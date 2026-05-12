const prisma = require('../config/db');

const userSelect = {
  id: true,
  username: true,
  profile: { select: { displayName: true, avatarUrl: true } },
};

const getOrCreateConversation = async (userId, otherUserId) => {
  const [user1Id, user2Id] = [userId, otherUserId].sort();

  let conversation = await prisma.conversation.findUnique({
    where: { user1Id_user2Id: { user1Id, user2Id } },
    include: {
      user1: { select: userSelect },
      user2: { select: userSelect },
    },
  });

  if (!conversation) {
    conversation = await prisma.conversation.create({
      data: { user1Id, user2Id },
      include: {
        user1: { select: userSelect },
        user2: { select: userSelect },
      },
    });
  }

  // Always attach otherUser from the caller's perspective
  conversation.otherUser = conversation.user1Id === userId
    ? conversation.user2
    : conversation.user1;

  return conversation;
};

const getConversations = async (userId) => {
  const conversations = await prisma.conversation.findMany({
    where: {
      OR: [{ user1Id: userId }, { user2Id: userId }],
    },
    include: {
      user1: { select: userSelect },
      user2: { select: userSelect },
      messages: {
        orderBy: { createdAt: 'desc' },
        take: 1,
        select: {
          id: true,
          content: true,
          imageUrl: true,
          createdAt: true,
          senderId: true,
        },
      },
    },
    orderBy: { updatedAt: 'desc' },
  });

  return conversations.map(c => ({
    ...c,
    otherUser: c.user1Id === userId ? c.user2 : c.user1,
    lastMessage: c.messages[0] || null,
    messages: undefined,
  }));
};

const getMessages = async (conversationId, userId) => {
  const conversation = await prisma.conversation.findUnique({
    where: { id: conversationId },
  });

  if (!conversation) throw Object.assign(new Error('Conversation not found'), { status: 404 });
  if (conversation.user1Id !== userId && conversation.user2Id !== userId) {
    throw Object.assign(new Error('Forbidden'), { status: 403 });
  }

  return prisma.message.findMany({
    where: { conversationId },
    orderBy: { createdAt: 'asc' },
    select: {
      id: true,
      content: true,
      imageUrl: true,
      senderId: true,
      createdAt: true,
      sender: { select: userSelect },
    },
  });
};

const sendMessage = async (senderId, conversationId, { content, imageUrl }) => {
  const conversation = await prisma.conversation.findUnique({
    where: { id: conversationId },
  });

  if (!conversation) throw Object.assign(new Error('Conversation not found'), { status: 404 });
  if (conversation.user1Id !== senderId && conversation.user2Id !== senderId) {
    throw Object.assign(new Error('Forbidden'), { status: 403 });
  }

  const message = await prisma.message.create({
    data: { content, imageUrl, senderId, conversationId },
    select: {
      id: true,
      content: true,
      imageUrl: true,
      senderId: true,
      createdAt: true,
      sender: { select: userSelect },
    },
  });

  await prisma.conversation.update({
    where: { id: conversationId },
    data: { updatedAt: new Date() },
  });

  return message;
};

const deleteMessage = async (messageId, userId) => {
  const message = await prisma.message.findUnique({ where: { id: messageId } });
  if (!message) throw Object.assign(new Error('Message not found'), { status: 404 });
  if (message.senderId !== userId) throw Object.assign(new Error('Forbidden'), { status: 403 });
  await prisma.message.delete({ where: { id: messageId } });
};

const clearConversation = async (conversationId, userId) => {
  const conversation = await prisma.conversation.findUnique({
    where: { id: conversationId },
  });
  if (!conversation) throw Object.assign(new Error('Not found'), { status: 404 });
  if (conversation.user1Id !== userId && conversation.user2Id !== userId) {
    throw Object.assign(new Error('Forbidden'), { status: 403 });
  }
  await prisma.message.deleteMany({ where: { conversationId } });
};

const deleteConversation = async (conversationId, userId) => {
  const conversation = await prisma.conversation.findUnique({
    where: { id: conversationId },
  });
  if (!conversation) throw Object.assign(new Error('Not found'), { status: 404 });
  if (conversation.user1Id !== userId && conversation.user2Id !== userId) {
    throw Object.assign(new Error('Forbidden'), { status: 403 });
  }
  await prisma.conversation.delete({ where: { id: conversationId } });
};

module.exports = {
  getOrCreateConversation,
  getConversations,
  getMessages,
  sendMessage,
  deleteMessage,
  clearConversation,
  deleteConversation,
};