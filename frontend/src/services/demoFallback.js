// LocalStorage-backed fallback used ONLY when the FastAPI backend is not running.
// Real backend validation errors (400/401/403/404/409/422 with JSON detail) are never swallowed.

const KEYS = {
  USERS: 'sf_demo_users',
  WEBSITES: 'sf_demo_websites',
  ORDERS: 'sf_demo_orders',
};

function readStore(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function writeStore(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function isBackendUnavailable(error) {
  if (!error) return false;
  if (!error.response || error.code === 'ERR_NETWORK') return true;
  // Vite dev proxy returns 500/502/504 without FastAPI's JSON { detail } when backend is down
  if (error.response.status >= 500 && !error.response.data?.detail) return true;
  return false;
}

function slugify(name) {
  return (name || 'business')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'business';
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.readAsDataURL(file);
  });
}

export const demoFallback = {
  register({ name, email, password }) {
    const users = readStore(KEYS.USERS);
    const normalizedEmail = email.trim().toLowerCase();
    if (users.some((u) => u.email === normalizedEmail)) {
      const err = new Error('Email already registered');
      err.response = { status: 409, data: { detail: 'Email already registered' } };
      throw err;
    }
    const newUser = {
      id: Date.now(),
      name: name.trim(),
      email: normalizedEmail,
      password,
      created_at: new Date().toISOString(),
    };
    writeStore(KEYS.USERS, [...users, newUser]);
    const { password: _, ...safeUser } = newUser;
    return {
      access_token: `demo-token-${newUser.id}`,
      token_type: 'bearer',
      user: safeUser,
    };
  },

  login({ email, password }) {
    const users = readStore(KEYS.USERS);
    const normalizedEmail = email.trim().toLowerCase();
    const found = users.find((u) => u.email === normalizedEmail && u.password === password);
    if (!found) {
      const err = new Error('Invalid credentials');
      err.response = { status: 401, data: { detail: 'Invalid email or password' } };
      throw err;
    }
    const { password: _, ...safeUser } = found;
    return {
      access_token: `demo-token-${found.id}`,
      token_type: 'bearer',
      user: safeUser,
    };
  },

  getMe() {
    const token = localStorage.getItem('token') || '';
    if (!token.startsWith('demo-token-')) {
      const err = new Error('Unauthorized');
      err.response = { status: 401 };
      throw err;
    }
    const userId = Number(token.replace('demo-token-', ''));
    const users = readStore(KEYS.USERS);
    const found = users.find((u) => u.id === userId);
    if (!found) {
      const err = new Error('Unauthorized');
      err.response = { status: 401 };
      throw err;
    }
    const { password: _, ...safeUser } = found;
    return safeUser;
  },

  getCurrentUserId() {
    const token = localStorage.getItem('token') || '';
    if (token.startsWith('demo-token-')) {
      return Number(token.replace('demo-token-', ''));
    }
    return 1;
  },

  createWebsite(payload) {
    const websites = readStore(KEYS.WEBSITES);
    const userId = this.getCurrentUserId();
    const newSite = {
      id: Date.now(),
      user_id: userId,
      slug: null,
      selected_template_id: null,
      is_published: false,
      updated_at: new Date().toISOString(),
      ...payload,
    };
    writeStore(KEYS.WEBSITES, [newSite, ...websites]);
    return newSite;
  },

  getMyWebsites() {
    const userId = this.getCurrentUserId();
    const websites = readStore(KEYS.WEBSITES);
    return websites.filter((w) => w.user_id === userId);
  },

  updateWebsite(id, payload) {
    const websites = readStore(KEYS.WEBSITES);
    let updated = null;
    const next = websites.map((w) => {
      if (String(w.id) === String(id)) {
        updated = { ...w, ...payload, updated_at: new Date().toISOString() };
        return updated;
      }
      return w;
    });
    writeStore(KEYS.WEBSITES, next);
    return updated;
  },

  deleteWebsite(id) {
    const websites = readStore(KEYS.WEBSITES);
    writeStore(
      KEYS.WEBSITES,
      websites.filter((w) => String(w.id) !== String(id))
    );
    return { deleted: true };
  },

  async uploadImage(formData) {
    const files = formData.getAll('files');
    if (files.length > 0) {
      const urls = await Promise.all(files.map((f) => fileToDataUrl(f)));
      return { urls };
    }
    const single = formData.get('file');
    if (single) {
      const url = await fileToDataUrl(single);
      return { url };
    }
    return { url: '' };
  },

  checkout({ websiteId, templateId, paymentMethod }) {
    const websites = readStore(KEYS.WEBSITES);
    const orders = readStore(KEYS.ORDERS);
    const userId = this.getCurrentUserId();
    const target = websites.find((w) => String(w.id) === String(websiteId));
    if (!target) {
      const err = new Error('Website not found');
      err.response = { status: 404, data: { detail: 'Website not found' } };
      throw err;
    }

    const priceMap = { 1: 999, 2: 1999, 3: 2999, 4: 3999 };
    const amount = priceMap[Number(templateId)] || 999;

    // Collision-free slug generation
    let slug = target.slug;
    if (!slug) {
      const base = slugify(target.company_name);
      const existingSlugs = new Set(websites.map((w) => w.slug).filter(Boolean));
      slug = base;
      let counter = 2;
      while (existingSlugs.has(slug)) {
        slug = `${base}-${counter}`;
        counter += 1;
      }
    }

    const updatedSite = {
      ...target,
      slug,
      selected_template_id: Number(templateId),
      is_published: true,
      updated_at: new Date().toISOString(),
    };
    writeStore(
      KEYS.WEBSITES,
      websites.map((w) => (String(w.id) === String(websiteId) ? updatedSite : w))
    );

    const order = {
      id: Date.now(),
      user_id: userId,
      website_id: Number(websiteId),
      template_id: Number(templateId),
      amount,
      payment_status: 'paid',
      payment_method: paymentMethod,
      transaction_ref: `TXN-${Math.random().toString(36).slice(2, 10).toUpperCase()}`,
      created_at: new Date().toISOString(),
    };
    writeStore(KEYS.ORDERS, [order, ...orders]);

    return {
      order,
      slug,
      live_url: `/site/${slug}`,
      website: updatedSite,
    };
  },

  getMyOrders() {
    const userId = this.getCurrentUserId();
    return readStore(KEYS.ORDERS).filter((o) => o.user_id === userId);
  },

  getPublishedSite(slug) {
    const websites = readStore(KEYS.WEBSITES);
    const found = websites.find((w) => w.slug === slug && w.is_published);
    if (!found) {
      return { published: false };
    }
    const tierNames = { 1: 'Basic', 2: 'Standard', 3: 'Professional', 4: 'Premium' };
    return {
      published: true,
      website: found,
      template: {
        id: found.selected_template_id || 1,
        tier_name: tierNames[found.selected_template_id] || 'Basic',
      },
      industry_theme: null,
    };
  },
};
