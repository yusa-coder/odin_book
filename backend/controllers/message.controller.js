const messageService = require('../services/message.service');

const getConversations = async (req, res, next) => {
  try {
    const conversations = await messageService.getConversations(req.user.id);
    res.json(conversations);
  } catch (err) { next(err); }
};

const openConversation = async (req, res, next) => {
  try {
    const conversation = await messageService.getOrCreateConversation(
      req.user.id,
      req.params.userId
    );
    res.json(conversation);
  } catch (err) { next(err); }
};

const getMessages = async (req, res, next) => {
  try {
    const messages = await messageService.getMessages(req.params.id, req.user.id);
    res.json(messages);
  } catch (err) { next(err); }
};

const sendMessage = async (req, res, next) => {
  try {
    const { content, imageUrl } = req.body;
    if (!content?.trim() && !imageUrl) {
      return res.status(400).json({ message: 'Message cannot be empty' });
    }
    const message = await messageService.sendMessage(
      req.user.id,
      req.params.id,
      { content: content || '', imageUrl }
    );
    res.status(201).json(message);
  } catch (err) { next(err); }
};

const deleteMessage = async (req, res, next) => {
  try {
    await messageService.deleteMessage(req.params.messageId, req.user.id);
    res.status(204).send();
  } catch (err) { next(err); }
};

const clearConversation = async (req, res, next) => {
  try {
    await messageService.clearConversation(req.params.id, req.user.id);
    res.status(204).send();
  } catch (err) { next(err); }
};

const deleteConversation = async (req, res, next) => {
  try {
    await messageService.deleteConversation(req.params.id, req.user.id);
    res.status(204).send();
  } catch (err) { next(err); }
};

module.exports = {
  getConversations,
  openConversation,
  getMessages,
  sendMessage,
  deleteMessage,
  clearConversation,
  deleteConversation,
};