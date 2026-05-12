const router = require('express').Router();
const authenticate = require('../middleware/authenticate');
const {
  getConversations,
  openConversation,
  getMessages,
  sendMessage,
  deleteMessage,
  clearConversation,
  deleteConversation,
} = require('../controllers/message.controller');

router.use(authenticate);

router.get('/', getConversations);
router.post('/open/:userId', openConversation);
router.get('/:id/messages', getMessages);
router.post('/:id/messages', sendMessage);
router.delete('/:id/messages/:messageId', deleteMessage);
router.delete('/:id/messages', clearConversation);
router.delete('/:id', deleteConversation);

module.exports = router;