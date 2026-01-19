const express = require('express');
const router = express.Router();
const { loginUser, registerUser } = require('../controllers/auth.controller');
const { protect, admin } = require('../middleware/auth.middleware');

router.post('/signup', registerUser);
router.post('/login', loginUser);

module.exports = router;
