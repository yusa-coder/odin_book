const router = require('express').Router();
const authenticate = require('../middleware/authenticate');
const { getProfile, updateProfile, uploadAvatar } = require('../controllers/profile.controller');

router.use(authenticate);

router.get('/me', getProfile);
router.put('/me', updateProfile);
router.post('/me/avatar', uploadAvatar);

module.exports = router;