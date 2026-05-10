import { api } from './api';

const toBase64 = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });

export const profileService = {
  getMe: () => api.get('/profile/me'),
  update: (data) => api.put('/profile/me', data),
  uploadAvatar: async (file) => {
    const avatarUrl = await toBase64(file);
    return api.post('/profile/me/avatar', { avatarUrl });
  },
};