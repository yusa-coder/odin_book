// routes/post.routes.js
const router = require('express').Router();
const authenticate = require('../middleware/authenticate');
const {
  getFeed,
  createPost,
  getPost,
  updatePost,
  deletePost,
  likePost,
  unlikePost,
  addComment,
  getComments,
  deleteComment,
} = require('../controllers/post.controller');

router.use(authenticate);

router.get('/feed', getFeed);
router.post('/', createPost);
router.get('/:id', getPost);
router.put('/:id', updatePost);
router.delete('/:id', deletePost);

router.post('/:id/like', likePost);
router.delete('/:id/like', unlikePost);

router.get('/:id/comments', getComments);
router.post('/:id/comments', addComment);
router.delete('/:id/comments/:commentId', deleteComment);

module.exports = router;