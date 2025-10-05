// routes/userRoutes.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware'); // Panggil si penjaga
const { getUserProfile, updateUserProfile, changePassword } = require('../controllers/userController');

// Alamat-alamat ini akan dilindungi oleh middleware 'auth'
// GET /api/users/me -> Dapatkan profil
// PUT /api/users/me -> Update profil
router.route('/me').get(auth, getUserProfile).put(auth, updateUserProfile);

// POST /api/users/change-password -> Ubah password
router.post('/change-password', auth, changePassword);

module.exports = router;