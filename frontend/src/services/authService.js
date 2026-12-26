import api from './api';
import { demoFallback, isBackendUnavailable } from './demoFallback';

export const authService = {
  async register({ name, email, password }) {
    try {
      const { data } = await api.post('/auth/register', { name, email, password });
      return data;
    } catch (error) {
      if (isBackendUnavailable(error)) {
        return demoFallback.register({ name, email, password });
      }
      throw error;
    }
  },

  async login({ email, password }) {
    try {
      const { data } = await api.post('/auth/login', { email, password });
      return data;
    } catch (error) {
      if (isBackendUnavailable(error)) {
        return demoFallback.login({ email, password });
      }
      throw error;
    }
  },

  async getMe() {
    try {
      const { data } = await api.get('/auth/me');
      return data;
    } catch (error) {
      if (isBackendUnavailable(error)) {
        return demoFallback.getMe();
      }
      throw error;
    }
  },
};
