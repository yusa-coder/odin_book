// controllers/user.controller.js
const userService = require('../services/user.service');

const getAllUsers = async (req, res, next) => {
  try {
    const { search } = req.query;
    const users = await userService.getAllUsers(req.user.id, search);
    res.json(users);
  } catch (err) { next(err); }
};

const getUserById = async (req, res, next) => {
  try {
    const user = await userService.getUserById(req.params.id, req.user.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (err) { next(err); }
};

const followUser = async (req, res, next) => {
  try {
    if (req.params.id === req.user.id) {
      return res.status(400).json({ message: 'Cannot follow yourself' });
    }
    const result = await userService.followUser(req.user.id, req.params.id);
    res.status(201).json(result);
  } catch (err) { next(err); }
};

const unfollowUser = async (req, res, next) => {
  try {
    await userService.unfollowUser(req.user.id, req.params.id);
    res.status(204).send();
  } catch (err) { next(err); }
};

const acceptFollow = async (req, res, next) => {
  try {
    const result = await userService.acceptFollow(req.params.id, req.user.id);
    res.json(result);
  } catch (err) { next(err); }
};

const getFollowers = async (req, res, next) => {
  try {
    const followers = await userService.getFollowers(req.params.id);
    res.json(followers);
  } catch (err) { next(err); }
};

const getFollowing = async (req, res, next) => {
  try {
    const following = await userService.getFollowing(req.params.id);
    res.json(following);
  } catch (err) { next(err); }
};

module.exports = { getAllUsers, getUserById, followUser, unfollowUser, acceptFollow, getFollowers, getFollowing };