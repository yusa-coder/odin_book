// services/user.service.js
const prisma = require('../config/db');

const userSelect = {
  id: true,
  username: true,
  profile: { select: { displayName: true, avatarUrl: true, bio: true } },
  _count: { select: { followers: true, following: true, posts: true } },
};

const formatUser = (user, followStatus = null) => ({
  ...user,
  followerCount: user._count?.followers ?? 0,
  followingCount: user._count?.following ?? 0,
  postCount: user._count?.posts ?? 0,
  followStatus,
  _count: undefined,
});

const getAllUsers = async (currentUserId, search) => {
  const where = search
    ? {
        OR: [
          { username: { contains: search, mode: 'insensitive' } },
          { profile: { displayName: { contains: search, mode: 'insensitive' } } },
        ],
        NOT: { id: currentUserId },
      }
    : { NOT: { id: currentUserId } };

  const users = await prisma.user.findMany({
    where,
    select: userSelect,
    orderBy: { createdAt: 'desc' },
  });

  // Get follow statuses for current user
  const follows = await prisma.follow.findMany({
    where: { followerId: currentUserId },
    select: { followingId: true, status: true },
  });
  const followMap = Object.fromEntries(follows.map(f => [f.followingId, f.status]));

  return users.map(u => formatUser(u, followMap[u.id] || null));
};

const getUserById = async (id, currentUserId) => {
  const user = await prisma.user.findUnique({
    where: { id },
    select: {
      ...userSelect,
      posts: {
        orderBy: { createdAt: 'desc' },
        take: 20,
        select: {
          id: true,
          content: true,
          imageUrl: true,
          createdAt: true,
          _count: { select: { likes: true, comments: true } },
        },
      },
    },
  });
  if (!user) return null;

  const follow = await prisma.follow.findUnique({
    where: { followerId_followingId: { followerId: currentUserId, followingId: id } },
  });

  return formatUser(user, follow?.status || null);
};

const followUser = async (followerId, followingId) => {
  const existing = await prisma.follow.findUnique({
    where: { followerId_followingId: { followerId, followingId } },
  });
  if (existing) return existing;

  return prisma.follow.create({
    data: { followerId, followingId, status: 'PENDING' },
  });
};

const unfollowUser = async (followerId, followingId) => {
  await prisma.follow.deleteMany({ where: { followerId, followingId } });
};

const acceptFollow = async (followerId, followingId) => {
  return prisma.follow.update({
    where: { followerId_followingId: { followerId, followingId } },
    data: { status: 'ACCEPTED' },
  });
};

const getFollowers = async (userId) => {
  const follows = await prisma.follow.findMany({
    where: { followingId: userId, status: 'ACCEPTED' },
    select: {
      follower: { select: userSelect },
    },
  });
  return follows.map(f => formatUser(f.follower));
};

const getFollowing = async (userId) => {
  const follows = await prisma.follow.findMany({
    where: { followerId: userId, status: 'ACCEPTED' },
    select: {
      following: { select: userSelect },
    },
  });
  return follows.map(f => formatUser(f.following));
};

module.exports = { getAllUsers, getUserById, followUser, unfollowUser, acceptFollow, getFollowers, getFollowing };