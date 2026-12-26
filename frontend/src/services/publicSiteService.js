import api from './api';
import { demoFallback, isBackendUnavailable } from './demoFallback';

export const publicSiteService = {
  async getPublishedSite(slug) {
    try {
      const { data } = await api.get(`/public/site/${encodeURIComponent(slug)}`);
      return data;
    } catch (error) {
      if (isBackendUnavailable(error)) {
        return demoFallback.getPublishedSite(slug);
      }
      const status = error.response?.status;
      if (status === 404 || status === 403) {
        return { published: false };
      }
      throw error;
    }
  },
};
