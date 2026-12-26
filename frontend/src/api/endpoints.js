import { apiRequest } from './client';

export const authApi = {
  register(payload) {
    return apiRequest('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  login(payload) {
    return apiRequest('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  forgotPassword(payload) {
    return apiRequest('/api/auth/forgot-password', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  verifyOtp(payload) {
    return apiRequest('/api/auth/verify-otp', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  resetPassword(payload) {
    return apiRequest('/api/auth/reset-password', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },
};

export const usersApi = {
  me() {
    return apiRequest('/api/users/me');
  },
};

export const templatesApi = {
  list() {
    return apiRequest('/api/templates');
  },

  getById(id) {
    return apiRequest(`/api/templates/${encodeURIComponent(id)}`);
  },
};

export const themesApi = {
  getByIndustry(industry) {
    return apiRequest(`/api/themes/${encodeURIComponent(industry)}`);
  },
};

export const websiteApi = {
  list() {
    return apiRequest('/api/website');
  },

  getById(id) {
    return apiRequest(`/api/website/${encodeURIComponent(id)}`);
  },

  create(payload) {
    return apiRequest('/api/website', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  update(id, payload) {
    return apiRequest(`/api/website/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    });
  },
};

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve({ url: reader.result, isLocalPreview: true });
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.readAsDataURL(file);
  });
}

export const uploadApi = {
  async uploadImage(file) {
    const formData = new FormData();
    formData.append('file', file);
    try {
      const res = await apiRequest('/api/upload', {
        method: 'POST',
        body: formData,
      });
      return { url: res?.url || res?.imageUrl || res?.data?.url };
    } catch (err) {
      // Fall back to local browser preview only when backend server is unreachable
      if (!err.status) {
        return readFileAsDataUrl(file);
      }
      throw err;
    }
  },
};

export const ordersApi = {
  checkout(payload) {
    return apiRequest('/api/orders/checkout', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  getById(id) {
    return apiRequest(`/api/orders/${encodeURIComponent(id)}`);
  },
};

export const publicApi = {
  getSiteBySlug(slug) {
    return apiRequest(`/api/public/site/${encodeURIComponent(slug)}`);
  },
};

export const healthApi = {
  check() {
    return apiRequest('/api/health');
  },
};
