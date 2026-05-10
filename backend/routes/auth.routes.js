// routes/auth.routes.js
const router = require('express').Router();
const { register, login, guestLogin } = require('../controllers/auth.controller');

router.post('/register', register);
router.post('/login', login);
router.post('/guest', guestLogin);

module.exports = router;