// controllers/authController.js
const User = require('../models/userModel');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Proses Signup
exports.registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        if (!name || !email || !password) return res.status(400).json({ message: 'Semua field harus diisi.' });
        let user = await User.findOne({ email });
        if (user) return res.status(400).json({ message: 'Email sudah terdaftar.' });
        user = new User({ name, email, password });
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(password, salt);
        await user.save();
        res.status(201).json({ message: 'Pendaftaran berhasil! Silakan login.' });
    } catch (error) { res.status(500).json({ message: 'Server error.' }); }
};

// Proses Login
exports.loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ message: 'Email atau kata sandi salah.' });
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ message: 'Email atau kata sandi salah.' });
        const payload = { user: { id: user.id } };
        const token = jwt.sign(payload, 'kunci_rahasia_super_aman_filance', { expiresIn: '8h' });
        res.json({ token });
    } catch (error) { res.status(500).json({ message: 'Server error.' }); }
};