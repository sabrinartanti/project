// controllers/dashboardController.js
const User = require('../models/userModel');
const Project = require('../models/projectModel');
const Transaction = require('../models/transactionModel');
const Task = require('../models/taskModel');

exports.getDashboardData = async (req, res) => {
    try {
        const userId = req.user.id;
        const now = new Date();
        const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

        // 1. Ambil data pengguna dan proyek kritis secara bersamaan
        const [user, criticalProjects, tasks] = await Promise.all([
            User.findById(userId).select('-password'),
            Project.find({ user: userId, status: { $in: ['aktif'] } }).sort({ deadline: 1 }).limit(2),
            Task.find({ user: userId, completed: false }).sort({ urgent: -1, createdAt: 1 })
        ]);

        // 2. Hitung total pendapatan bulan ini
        const financialData = await Transaction.aggregate([
            { $match: { user: userId, type: 'income', date: { $gte: startOfMonth } } },
            { $group: { _id: null, currentRevenue: { $sum: '$amount' } } }
        ]);
        const currentRevenue = financialData.length > 0 ? financialData[0].currentRevenue : 0;

        // 3. Gabungkan semua data menjadi satu paket
        const dashboardData = {
            user: { name: user.name },
            financials: {
                monthlyTarget: user.monthlyTarget || 10000, // Asumsi ada target di model user
                currentRevenue: currentRevenue,
                upcomingPayments: 1500 // Placeholder
            },
            projects: criticalProjects,
            tasks: tasks
        };

        res.json(dashboardData);
    } catch (error) {
        console.error("Dashboard Error:", error);
        res.status(500).json({ message: "Gagal memuat data dashboard" });
    }
};