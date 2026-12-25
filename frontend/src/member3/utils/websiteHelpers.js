export function safeText(value, fallback = '') {
  if (value === null || value === undefined) return fallback;
  if (typeof value === 'object') return fallback;
  const str = String(value).trim();
  if (!str || str === 'undefined' || str === 'null' || str === 'NaN' || str === '[object Object]') {
    return fallback;
  }
  return str;
}

export function safeNumber(value) {
  if (value === null || value === undefined || value === '') return null;
  const num = Number(value);
  if (!Number.isFinite(num) || num < 0) return null;
  return num;
}

export function formatStatNumber(value) {
  const num = safeNumber(value);
  if (num === null) return null;
  return new Intl.NumberFormat('en-IN').format(num);
}

export function sanitizePhoneHref(phone) {
  const raw = safeText(phone);
  if (!raw) return null;
  const cleaned = raw.replace(/[^\d+]/g, '');
  if (cleaned.length < 7) return null;
  return `tel:${cleaned}`;
}

export function sanitizeEmailHref(email) {
  const raw = safeText(email);
  if (!raw || !raw.includes('@') || raw.includes(' ')) return null;
  return `mailto:${raw}`;
}

export function sanitizeWhatsAppHref(whatsapp) {
  const raw = safeText(whatsapp);
  if (!raw) return null;
  if (raw.startsWith('https://wa.me/')) return raw;
  const digits = raw.replace(/[^\d]/g, '');
  if (digits.length < 8) return null;
  return `https://wa.me/${digits}`;
}

export function sanitizeExternalUrl(url) {
  const raw = safeText(url);
  if (!raw) return null;
  if (raw.startsWith('/')) return raw.startsWith('//') || raw.includes('\\') ? null : raw;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function getGoogleMapsDirectionsUrl(address, mapUrl) {
  const safeMap = sanitizeExternalUrl(mapUrl);
  if (safeMap?.startsWith('https://')) {
    const parsed = new URL(safeMap);
    if (['google.com', 'www.google.com', 'maps.google.com'].includes(parsed.hostname)
        && /^\/maps(\/|$)/.test(parsed.pathname) && !parsed.pathname.includes('/embed')
        && parsed.searchParams.get('output') !== 'embed') return safeMap;
  }
  const cleanAddress = safeText(address);
  if (!cleanAddress) return null;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(cleanAddress)}`;
}

export function getSafeGoogleMapsEmbedUrl(mapUrl, address) {
  const raw = safeText(mapUrl);
  if (raw) {
    try {
      const parsed = new URL(raw);
      const host = parsed.hostname.toLowerCase();
      const isGoogle =
        parsed.protocol === 'https:' &&
        (host === 'www.google.com' || host === 'maps.google.com' || host.endsWith('.google.com'));
      if (isGoogle && parsed.pathname.includes('/maps')) {
        if (parsed.pathname.includes('/embed') || parsed.searchParams.get('output') === 'embed') {
          return parsed.toString();
        }
      }
    } catch {
      // fall through to address fallback
    }
  }

  const cleanAddress = safeText(address);
  if (!cleanAddress) return null;
  return `https://www.google.com/maps?q=${encodeURIComponent(cleanAddress)}&output=embed`;
}

export function normalizeRating(rating) {
  if (rating === null || rating === undefined || rating === '') return null;
  const num = Number(rating);
  if (!Number.isFinite(num) || num < 1 || num > 5) return null;
  return Math.round(num * 10) / 10;
}
