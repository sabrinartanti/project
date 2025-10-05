// server.js (VERSI YANG SUDAH DIPERBAIKI)

// 1. Impor semua library yang dibutuhkan
const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');

// 2. Buat aplikasi Express SEKARANG, di bagian atas
const app = express();

// Load environment variables (seperti MONGO_URI dan PORT)
dotenv.config();

// 3. Pasang middleware
app.use(cors()); // Mengizinkan koneksi dari frontend
app.use(express.json()); // Mengizinkan server membaca format JSON

// 4. Hubungkan ke Database MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB Connected...'))
    .catch(err => {
        console.error('MongoDB Connection Error:', err);
        process.exit(1); // Keluar dari aplikasi jika koneksi gagal
    });

// 5. Daftarkan semua alamat API (Routes)
// Pastikan semua file route ini ada di folder /routes/
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/projects', require('./routes/projectRoutes'));
app.use('/api/transactions', require('./routes/transactionRoutes'));
app.use('/api/reports', require('./routes/reportRoutes'));
app.use('/api/dashboard', require('./routes/dashboardRoutes'));
app.use('/api/tasks', require('./routes/taskRoutes'));
app.use('/api/ai', require('./routes/aiRoutes'));
app.use('/api/notifications', require('./routes/notificationRoutes'));


// Route dasar untuk mengecek apakah server berjalan
app.get('/', (req, res) => {
    res.send('Filance Backend API is running...');
});

// 6. Jalankan server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));