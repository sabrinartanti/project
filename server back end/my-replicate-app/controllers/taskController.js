// controllers/taskController.js
const Task = require('../models/taskModel');

exports.updateTaskStatus = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);
        if (!task) return res.status(404).json({ message: 'Tugas tidak ditemukan' });
        if (task.user.toString() !== req.user.id) return res.status(401).json({ message: 'Tidak diizinkan' });

        task.completed = req.body.completed;
        await task.save();
        res.json(task);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};