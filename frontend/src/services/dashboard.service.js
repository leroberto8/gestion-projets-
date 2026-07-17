/** services/dashboard.service.js */
import api from './api';

export const dashboardService = {
  getStats: () => api.get('/dashboard').then((r) => r.data),
  getLayout: () => api.get('/dashboard/layout').then((r) => r.data),
  saveLayout: (layout) => api.put('/dashboard/layout', { layout }).then((r) => r.data),
};
