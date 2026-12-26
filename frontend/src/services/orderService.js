import api from './api';
import { demoFallback, isBackendUnavailable } from './demoFallback';

export const orderService = {
  async checkout({ websiteId, templateId, paymentMethod = 'mock_sandbox' }) {
    try {
      const { data } = await api.post('/orders/checkout', {
        website_id: websiteId,
        template_id: templateId,
        payment_method: paymentMethod,
      });
      return data;
    } catch (error) {
      if (isBackendUnavailable(error)) {
        return demoFallback.checkout({ websiteId, templateId, paymentMethod });
      }
      throw error;
    }
  },

  async getMyOrders() {
    try {
      const { data } = await api.get('/orders/my');
      return data;
    } catch (error) {
      if (isBackendUnavailable(error)) {
        return demoFallback.getMyOrders();
      }
      throw error;
    }
  },
};
