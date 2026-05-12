import { api } from './api';

export const messageService = {
  getConversations: () => api.get('/conversations'),
  openConversation: (userId) => api.post(`/conversations/open/${userId}`),
  getMessages: (conversationId) => api.get(`/conversations/${conversationId}/messages`),
  sendMessage: (conversationId, data) => api.post(`/conversations/${conversationId}/messages`, data),
  deleteMessage: (conversationId, messageId) => api.delete(`/conversations/${conversationId}/messages/${messageId}`),
  clearConversation: (conversationId) => api.delete(`/conversations/${conversationId}/messages`),
  deleteConversation: (conversationId) => api.delete(`/conversations/${conversationId}`),
};