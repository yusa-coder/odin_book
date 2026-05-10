// routes/user.routes.js
const router = require('express').Router();
const authenticate = require('../middleware/authenticate');
const {
  getAllUsers,
  getUserById,
  followUser,
  unfollowUser,
  acceptFollow,
  getFollowers,
  getFollowing,
} = require('../controllers/user.controller');

router.use(authenticate);

router.get('/', getAllUsers);
router.get('/:id', getUserById);
router.post('/:id/follow', followUser);
router.delete('/:id/follow', unfollowUser);
router.put('/:id/follow/accept', acceptFollow);
router.get('/:id/followers', getFollowers);
router.get('/:id/following', getFollowing);

module.exports = router;