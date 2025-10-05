// routes/authRoutes.js
const express = require('express');
const router = express.Router();
const { registerUser, loginUser } = require('../controllers/authController');

// Alamat untuk signup: POST /api/auth/register
router.post('/register', registerUser);

// Alamat untuk login: POST /api/auth/login
router.post('/login', loginUser);

module.exports = router;