/** services/chat.service.js */
import api from './api';

export const chatService = {
  getConversations: () => api.get('/chat/conversations').then((r) => r.data),
  createConversation: (data) => api.post('/chat/conversations', data).then((r) => r.data),
  getMessages: (conversationId) => api.get(`/chat/conversations/${conversationId}/messages`).then((r) => r.data),
  sendMessage: (conversationId, contenu) =>
    api.post(`/chat/conversations/${conversationId}/messages`, { contenu }).then((r) => r.data),
};
