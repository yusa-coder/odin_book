// services/profile.service.js
const prisma = require('../config/db');

const getProfile = async (userId) => {
  return prisma.profile.findUnique({ where: { userId } });
};

const updateProfile = async (userId, data) => {
  return prisma.profile.update({
    where: { userId },
    data: {
      displayName: data.displayName,
      bio: data.bio,
      location: data.location,
      website: data.website,
    },
  });
};

const updateAvatar = async (userId, avatarUrl) => {
  return prisma.profile.update({
    where: { userId },
    data: { avatarUrl },
  });
};

module.exports = { getProfile, updateProfile, updateAvatar };