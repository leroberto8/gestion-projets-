/** services/team.service.js */
import api from './api';

export const teamService = {
  getAll: () => api.get('/teams').then((r) => r.data),
  getOne: (id) => api.get(`/teams/${id}`).then((r) => r.data),
  create: (data) => api.post('/teams', data).then((r) => r.data),
  update: (id, data) => api.put(`/teams/${id}`, data).then((r) => r.data),
  addMember: (id, user_id) => api.post(`/teams/${id}/members`, { user_id }).then((r) => r.data),
  removeMember: (id, userId) => api.delete(`/teams/${id}/members/${userId}`).then((r) => r.data),
  remove: (id) => api.delete(`/teams/${id}`).then((r) => r.data),
};
