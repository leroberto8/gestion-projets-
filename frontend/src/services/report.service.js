/** services/report.service.js */
import api from './api';

export const reportService = {
  getByProject: (projectId) => api.get(`/reports/project/${projectId}`).then((r) => r.data),
  generate: (data) => api.post('/reports/generate', data).then((r) => r.data),
  remove: (id) => api.delete(`/reports/${id}`).then((r) => r.data),
};
