import api from './api';
import { demoFallback, isBackendUnavailable } from './demoFallback';

export const websiteService = {
  async createWebsite(payload) {
    try {
      const { data } = await api.post('/website', payload);
      return data;
    } catch (error) {
      if (isBackendUnavailable(error)) {
        return demoFallback.createWebsite(payload);
      }
      throw error;
    }
  },

  async getMyWebsites() {
    try {
      const { data } = await api.get('/website/my');
      return data;
    } catch (error) {
      if (isBackendUnavailable(error)) {
        return demoFallback.getMyWebsites();
      }
      throw error;
    }
  },

  async updateWebsite(id, payload) {
    try {
      const { data } = await api.put(`/website/${id}`, payload);
      return data;
    } catch (error) {
      if (isBackendUnavailable(error)) {
        return demoFallback.updateWebsite(id, payload);
      }
      throw error;
    }
  },

  async deleteWebsite(id) {
    try {
      const { data } = await api.delete(`/website/${id}`);
      return data;
    } catch (error) {
      if (isBackendUnavailable(error)) {
        return demoFallback.deleteWebsite(id);
      }
      throw error;
    }
  },

  async uploadImage(formData) {
    try {
      const { data } = await api.post('/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      return data;
    } catch (error) {
      if (isBackendUnavailable(error)) {
        return demoFallback.uploadImage(formData);
      }
      throw error;
    }
  },

  async getThemeByIndustry(industry) {
    const { data } = await api.get(`/themes/${encodeURIComponent(industry)}`);
    return data;
  },
};
