// utils/gravatar.js
export const getGravatarUrl = (email, size = 200) => {
  // Basic fallback for frontend
  return `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(email)}&size=${size}`;
};