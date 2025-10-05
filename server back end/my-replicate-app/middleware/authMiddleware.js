// middleware/authMiddleware.js

const jwt = require('jsonwebtoken');
const User = require('../models/userModel');

const auth = async (req, res, next) => {
    let token;

    // Cek apakah header 'Authorization' ada dan dimulai dengan 'Bearer'
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            // 1. Ambil token dari header (hilangkan tulisan "Bearer ")
            token = req.headers.authorization.split(' ')[1];

            // 2. Verifikasi token menggunakan kunci rahasia yang SAMA seperti saat login
            const decoded = jwt.verify(token, 'kunci_rahasia_super_aman_filance');

            // 3. Cari pengguna di database berdasarkan ID yang ada di dalam token
            //    dan lampirkan data pengguna ke request (tanpa password)
            req.user = await User.findById(decoded.user.id).select('-password');
            
            // Jika pengguna tidak ditemukan, kirim error
            if (!req.user) {
                return res.status(401).json({ message: 'Otorisasi gagal, pengguna tidak ditemukan.' });
            }

            // 4. Lanjutkan ke fungsi controller selanjutnya
            next();

        } catch (error) {
            console.error('Token verification failed:', error);
            res.status(401).json({ message: 'Otorisasi gagal, token tidak valid.' });
        }
    }

    // Jika tidak ada token sama sekali
    if (!token) {
        res.status(401).json({ message: 'Otorisasi gagal, tidak ada token.' });
    }
};

module.exports = auth;