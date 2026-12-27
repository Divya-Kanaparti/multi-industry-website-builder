import { normalizeCatalog } from '../utils/catalog';
import axios from 'axios';
import { MOCK_BUSINESSES, MOCK_PUBLIC_SLUGS } from '../data/mockBusiness';
import { MOCK_TEMPLATES } from '../data/mockTemplates';
import { MOCK_THEMES } from '../data/mockThemes';
import { normalizeIndustryKey } from '../themes/industryThemes';
import { normalizeTemplateKey } from '../themes/templateFeatures';

export const IS_MOCK_MODE = import.meta.env.DEV && import.meta.env.MODE === 'template-engine';

const RAW_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/+$/, '');
const API_BASE_URL = RAW_BASE_URL.endsWith('/api')
  ? RAW_BASE_URL.slice(0, -4)
  : RAW_BASE_URL;

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 12000,
  headers: {
    'Content-Type': 'application/json',
  },
});

function createApiError(message, status = 500, code = 'API_ERROR') {
  const err = new Error(message);
  err.status = status;
  err.code = code;
  return err;
}

function findMockBusinessById(websiteId) {
  const idStr = String(websiteId || '').trim().toLowerCase();
  const byNumeric = Object.values(MOCK_BUSINESSES).find(
    (b) => String(b.id) === idStr
  );
  if (byNumeric) return byNumeric;

  const industryKey = normalizeIndustryKey(idStr);
  if (industryKey && MOCK_BUSINESSES[industryKey]) {
    return MOCK_BUSINESSES[industryKey];
  }
  return null;
}

export async function getBusinessById(websiteId, { signal, industryOverride = null } = {}) {
  if (!websiteId) {
    throw createApiError('Invalid website ID.', 400, 'INVALID_ID');
  }

  if (IS_MOCK_MODE) {
    if (industryOverride) {
      const normalized = normalizeIndustryKey(industryOverride);
      if (normalized && MOCK_BUSINESSES[normalized]) {
        return { ...MOCK_BUSINESSES[normalized], id: websiteId };
      }
    }
    const found = findMockBusinessById(websiteId);
    if (!found) {
      throw createApiError(`Website #${websiteId} was not found.`, 404, 'NOT_FOUND');
    }
    return found;
  }

  try {
    const { data } = await apiClient.get(`/api/website/${encodeURIComponent(websiteId)}`, { signal });
    return data;
  } catch (error) {
    if (axios.isCancel(error)) throw error;
    const status = error.response?.status || 500;
    if (status === 401 || status === 403) {
      throw createApiError('Your session has expired. Please log in again.', status, 'UNAUTHORIZED');
    }
    if (status === 404) {
      throw createApiError('Website details were not found.', 404, 'NOT_FOUND');
    }
    throw createApiError(
      error.response?.data?.detail || 'Unable to load business information.',
      status,
      'FETCH_FAILED'
    );
  }
}

export async function getTemplates({ signal } = {}) {
  if (IS_MOCK_MODE) {
    return MOCK_TEMPLATES;
  }

  try {
    const { data } = await apiClient.get('/api/templates', { signal });
    if (!Array.isArray(data)) {
      throw createApiError('Unexpected templates response format.', 500, 'INVALID_RESPONSE');
    }
    return normalizeCatalog(data);
  } catch (error) {
    if (axios.isCancel(error)) throw error;
    throw createApiError(
      error.response?.data?.detail || 'Unable to load website templates.',
      error.response?.status || 500,
      'FETCH_FAILED'
    );
  }
}

export async function getTemplateById(templateId, { signal } = {}) {
  if (!templateId) {
    throw createApiError('Invalid template ID.', 400, 'INVALID_ID');
  }

  if (IS_MOCK_MODE) {
    const key = normalizeTemplateKey(templateId);
    const found = MOCK_TEMPLATES.find((t) => t.tier_name === key || String(t.id) === String(templateId));
    if (!found) {
      throw createApiError('Requested template tier was not found.', 404, 'NOT_FOUND');
    }
    return found;
  }

  try {
    const { data } = await apiClient.get(`/api/templates/${encodeURIComponent(templateId)}`, { signal });
    return data;
  } catch (error) {
    if (axios.isCancel(error)) throw error;
    throw createApiError(
      error.response?.data?.detail || 'Unable to load selected template.',
      error.response?.status || 500,
      'FETCH_FAILED'
    );
  }
}

export async function getIndustryTheme(industry, { signal } = {}) {
  if (!industry) {
    throw createApiError('Industry identifier is required.', 400, 'INVALID_INDUSTRY');
  }

  if (IS_MOCK_MODE) {
    const key = normalizeIndustryKey(industry);
    if (!key || !MOCK_THEMES[key]) {
      throw createApiError(`Unknown industry "${industry}".`, 404, 'UNKNOWN_INDUSTRY');
    }
    return MOCK_THEMES[key];
  }

  try {
    const { data } = await apiClient.get(`/api/themes/${encodeURIComponent(industry)}`, { signal });
    return data;
  } catch (error) {
    if (axios.isCancel(error)) throw error;
    throw createApiError(
      error.response?.data?.detail || 'Unable to load industry theme.',
      error.response?.status || 500,
      'FETCH_FAILED'
    );
  }
}

export async function getPublishedWebsite(slug, { signal, mockTemplate = 'premium' } = {}) {
  if (!slug) {
    throw createApiError('Website slug is missing.', 400, 'INVALID_SLUG');
  }

  if (IS_MOCK_MODE) {
    const industryKey = MOCK_PUBLIC_SLUGS[slug] || normalizeIndustryKey(slug);
    if (!industryKey || !MOCK_BUSINESSES[industryKey]) {
      throw createApiError(`Published website "${slug}" was not found.`, 404, 'NOT_FOUND');
    }
    const tplKey = normalizeTemplateKey(mockTemplate) || 'premium';
    const template = MOCK_TEMPLATES.find((t) => t.tier_name === tplKey) || MOCK_TEMPLATES[3];
    return {
      business: MOCK_BUSINESSES[industryKey],
      template,
      theme: MOCK_THEMES[industryKey],
      published: true,
    };
  }

  try {
    const { data } = await apiClient.get(`/api/public/site/${encodeURIComponent(slug)}`, { signal });
    if (!data || !data.business || !data.template) {
      throw createApiError('Incomplete published website payload.', 500, 'INVALID_RESPONSE');
    }
    if (data.published === false || data.business.is_published === false ||
        (data.payment_status && data.payment_status !== 'paid')) {
      throw createApiError('This website is not published yet.', 403, 'UNPUBLISHED');
    }
    return data;
  } catch (error) {
    if (axios.isCancel(error)) throw error;
    if (error.code === 'UNPUBLISHED' || error.code === 'INVALID_RESPONSE') throw error;
    const status = error.response?.status || 500;
    if (status === 404) {
      throw createApiError('Website not found.', 404, 'NOT_FOUND');
    }
    if (status === 403) {
      throw createApiError('This website is currently unpublished.', 403, 'UNPUBLISHED');
    }
    throw createApiError(
      error.response?.data?.detail || 'Unable to load this website right now.',
      status,
      'FETCH_FAILED'
    );
  }
}
