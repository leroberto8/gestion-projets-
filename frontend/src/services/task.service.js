/** services/task.service.js — Appels API liés aux tâches */
import api from './api';

export const taskService = {
  getAll: (params) => api.get('/tasks', { params }).then((r) => r.data),
  getOne: (id) => api.get(`/tasks/${id}`).then((r) => r.data),
  create: (data) => api.post('/tasks', data).then((r) => r.data),
  update: (id, data) => api.put(`/tasks/${id}`, data).then((r) => r.data),
  updateStatus: (id, statut) => api.patch(`/tasks/${id}/status`, { statut }).then((r) => r.data),
  assign: (id, user_ids) => api.post(`/tasks/${id}/assign`, { user_ids }).then((r) => r.data),
  remove: (id) => api.delete(`/tasks/${id}`).then((r) => r.data),
  getComments: (taskId) => api.get(`/tasks/${taskId}/comments`).then((r) => r.data),
  addComment: (taskId, contenu) => api.post(`/tasks/${taskId}/comments`, { contenu }).then((r) => r.data),
  getAttachments: (taskId) => api.get(`/tasks/${taskId}/attachments`).then((r) => r.data),
  uploadAttachment: (taskId, formData) =>
    api.post(`/tasks/${taskId}/attachments`, formData, { headers: { 'Content-Type': 'multipart/form-data' } }).then((r) => r.data),
  logTime: (taskId, data) => api.post(`/tasks/${taskId}/time`, data).then((r) => r.data),
};
