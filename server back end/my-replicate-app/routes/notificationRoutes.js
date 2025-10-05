// routes/notificationRoutes.js
const express = require('express');
const router = express.Router();
const Notification = require('../models/Notification');

// ✅ GET semua notifikasi
router.get('/', async (req, res) => {
  try {
    const notifications = await Notification.find().sort({ created_at: -1 });
    res.json(notifications);
  } catch (error) {
    console.error('Gagal ambil notifikasi:', error);
    res.status(500).json({ message: 'Gagal mengambil notifikasi' });
  }
});

// ✅ Tandai satu notifikasi sebagai dibaca
router.put('/:id/read', async (req, res) => {
  try {
    const { id } = req.params;
    await Notification.findByIdAndUpdate(id, { is_read: true });
    res.json({ success: true });
  } catch (error) {
    console.error('Gagal update notifikasi:', error);
    res.status(500).json({ message: 'Gagal memperbarui notifikasi' });
  }
});

// ✅ Tandai semua sebagai dibaca
router.put('/mark-all-read', async (req, res) => {
  try {
    await Notification.updateMany({}, { is_read: true });
    res.json({ success: true });
  } catch (error) {
    console.error('Gagal tandai semua:', error);
    res.status(500).json({ message: 'Gagal menandai semua notifikasi' });
  }
});

module.exports = router;