const router = require('express').Router();

router.use('/auth', require('./auth.routes'));
router.use('/posts', require('./post.routes'));
router.use('/users', require('./user.routes'));
router.use('/profile', require('./profile.routes'));
router.use('/conversations', require('./message.routes'));

module.exports = router;