// services/post.service.js
const prisma = require('../config/db');

const postSelect = (userId) => ({
  id: true,
  content: true,
  imageUrl: true,
  createdAt: true,
  updatedAt: true,
  author: {
    select: {
      id: true,
      username: true,
      profile: { select: { displayName: true, avatarUrl: true } },
    },
  },
  _count: { select: { likes: true, comments: true } },
  likes: userId ? { where: { userId }, select: { id: true } } : false,
});

const formatPost = (post, userId) => ({
  ...post,
  likeCount: post._count.likes,
  commentCount: post._count.comments,
  isLiked: userId ? post.likes?.length > 0 : false,
  likes: undefined,
  _count: undefined,
});

const getFeed = async (userId, page = 1, limit = 20) => {
  const skip = (page - 1) * limit;

  // Get IDs the user is accepted-following
  const following = await prisma.follow.findMany({
    where: { followerId: userId, status: 'ACCEPTED' },
    select: { followingId: true },
  });
  const followingIds = following.map(f => f.followingId);

  const [posts, total] = await Promise.all([
    prisma.post.findMany({
      where: { authorId: { in: [userId, ...followingIds] } },
      orderBy: { createdAt: 'desc' },
      skip,
      take: limit,
      select: postSelect(userId),
    }),
    prisma.post.count({
      where: { authorId: { in: [userId, ...followingIds] } },
    }),
  ]);

  return {
    posts: posts.map(p => formatPost(p, userId)),
    total,
    page,
    totalPages: Math.ceil(total / limit),
  };
};

const createPost = async (authorId, { content, imageUrl }) => {
  const post = await prisma.post.create({
    data: { content, imageUrl, authorId },
    select: postSelect(authorId),
  });
  return formatPost(post, authorId);
};

const getPostById = async (id, userId) => {
  const post = await prisma.post.findUnique({
    where: { id },
    select: postSelect(userId),
  });
  if (!post) return null;
  return formatPost(post, userId);
};

const updatePost = async (id, userId, { content }) => {
  const post = await prisma.post.findUnique({ where: { id } });
  if (!post) throw Object.assign(new Error('Post not found'), { status: 404 });
  if (post.authorId !== userId) throw Object.assign(new Error('Forbidden'), { status: 403 });

  const updated = await prisma.post.update({
    where: { id },
    data: { content },
    select: postSelect(userId),
  });
  return formatPost(updated, userId);
};

const deletePost = async (id, userId) => {
  const post = await prisma.post.findUnique({ where: { id } });
  if (!post) throw Object.assign(new Error('Post not found'), { status: 404 });
  if (post.authorId !== userId) throw Object.assign(new Error('Forbidden'), { status: 403 });
  await prisma.post.delete({ where: { id } });
};

const likePost = async (userId, postId) => {
  try {
    await prisma.like.create({ data: { userId, postId } });
  } catch (_) {
    // Already liked — ignore
  }
  const count = await prisma.like.count({ where: { postId } });
  return { likeCount: count, isLiked: true };
};

const unlikePost = async (userId, postId) => {
  await prisma.like.deleteMany({ where: { userId, postId } });
};

const getComments = async (postId) => {
  return prisma.comment.findMany({
    where: { postId },
    orderBy: { createdAt: 'asc' },
    select: {
      id: true,
      content: true,
      createdAt: true,
      author: {
        select: {
          id: true,
          username: true,
          profile: { select: { displayName: true, avatarUrl: true } },
        },
      },
    },
  });
};

const addComment = async (authorId, postId, content) => {
  return prisma.comment.create({
    data: { authorId, postId, content },
    select: {
      id: true,
      content: true,
      createdAt: true,
      author: {
        select: {
          id: true,
          username: true,
          profile: { select: { displayName: true, avatarUrl: true } },
        },
      },
    },
  });
};

const deleteComment = async (id, userId) => {
  const comment = await prisma.comment.findUnique({ where: { id } });
  if (!comment) throw Object.assign(new Error('Comment not found'), { status: 404 });
  if (comment.authorId !== userId) throw Object.assign(new Error('Forbidden'), { status: 403 });
  await prisma.comment.delete({ where: { id } });
};

module.exports = { getFeed, createPost, getPostById, updatePost, deletePost, likePost, unlikePost, getComments, addComment, deleteComment };