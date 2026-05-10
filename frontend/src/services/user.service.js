// services/user.service.js
import { api } from './api';

export const userService = {
  getAll: (search = '') => api.get(`/users${search ? `?search=${search}` : ''}`),
  getById: (id) => api.get(`/users/${id}`),
  follow: (id) => api.post(`/users/${id}/follow`),
  unfollow: (id) => api.delete(`/users/${id}/follow`),
  acceptFollow: (id) => api.put(`/users/${id}/follow/accept`),
  getFollowers: (id) => api.get(`/users/${id}/followers`),
  getFollowing: (id) => api.get(`/users/${id}/following`),
};