/** services/project.service.js — Appels API liés aux projets */
import api from './api';

export const projectService = {
  getAll: (params) => api.get('/projects', { params }).then((r) => r.data),
  getOne: (id) => api.get(`/projects/${id}`).then((r) => r.data),
  create: (data) => api.post('/projects', data).then((r) => r.data),
  update: (id, data) => api.put(`/projects/${id}`, data).then((r) => r.data),
  archive: (id) => api.put(`/projects/${id}/archive`).then((r) => r.data),
  clone: (id) => api.post(`/projects/${id}/clone`).then((r) => r.data),
  addMembers: (id, user_ids) => api.post(`/projects/${id}/members`, { user_ids }).then((r) => r.data),
  remove: (id) => api.delete(`/projects/${id}`).then((r) => r.data),
};
