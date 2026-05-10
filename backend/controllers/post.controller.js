const postService = require('../services/post.service');

const getFeed = async (req, res, next) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const posts = await postService.getFeed(req.user.id, Number(page), Number(limit));
    res.json(posts);
  } catch (err) { next(err); }
};

const createPost = async (req, res, next) => {
  try {
    const { content, imageUrl } = req.body;
    if (!content?.trim() && !imageUrl) {
      return res.status(400).json({ message: 'Post must have text or an image' });
    }
    const post = await postService.createPost(req.user.id, { content: content || '', imageUrl });
    res.status(201).json(post);
  } catch (err) { next(err); }
};

const getPost = async (req, res, next) => {
  try {
    const post = await postService.getPostById(req.params.id, req.user.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });
    res.json(post);
  } catch (err) { next(err); }
};

const updatePost = async (req, res, next) => {
  try {
    const { content } = req.body;
    const post = await postService.updatePost(req.params.id, req.user.id, { content });
    res.json(post);
  } catch (err) { next(err); }
};

const deletePost = async (req, res, next) => {
  try {
    await postService.deletePost(req.params.id, req.user.id);
    res.status(204).send();
  } catch (err) { next(err); }
};

const likePost = async (req, res, next) => {
  try {
    const result = await postService.likePost(req.user.id, req.params.id);
    res.json(result);
  } catch (err) { next(err); }
};

const unlikePost = async (req, res, next) => {
  try {
    await postService.unlikePost(req.user.id, req.params.id);
    res.status(204).send();
  } catch (err) { next(err); }
};

const getComments = async (req, res, next) => {
  try {
    const comments = await postService.getComments(req.params.id);
    res.json(comments);
  } catch (err) { next(err); }
};

const addComment = async (req, res, next) => {
  try {
    const { content } = req.body;
    if (!content?.trim()) return res.status(400).json({ message: 'Comment cannot be empty' });
    const comment = await postService.addComment(req.user.id, req.params.id, content);
    res.status(201).json(comment);
  } catch (err) { next(err); }
};

const deleteComment = async (req, res, next) => {
  try {
    await postService.deleteComment(req.params.commentId, req.user.id);
    res.status(204).send();
  } catch (err) { next(err); }
};

module.exports = {
  getFeed, createPost, getPost, updatePost, deletePost,
  likePost, unlikePost, getComments, addComment, deleteComment,
};