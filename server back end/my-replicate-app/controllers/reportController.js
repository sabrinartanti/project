// controllers/reportController.js

const Transaction = require('../models/transactionModel');
const Project = require('../models/projectModel');

// GET /api/reports?period=monthly
exports.getReportData = async (req, res) => {
    try {
        const { period } = req.query;
        let startDate = new Date();
        
        // Tentukan rentang waktu berdasarkan parameter 'period'
        if (period === 'monthly') {
            startDate.setDate(1);
            startDate.setHours(0, 0, 0, 0);
        } else if (period === 'quarterly') {
            startDate.setMonth(startDate.getMonth() - 3);
        } else if (period === 'yearly') {
            startDate.setFullYear(startDate.getFullYear(), 0, 1);
        }

        const transactions = await Transaction.find({ date: { $gte: startDate } });
        const projects = await Project.find({ createdAt: { $gte: startDate } });

        // Kalkulasi Keuangan
        const income = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
        const expense = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);

        const incomeByClient = projects.reduce((acc, p) => {
            acc[p.client] = (acc[p.client] || 0) + p.paidAmount;
            return acc;
        }, {});
        
        const expenseByCategory = transactions.filter(t => t.type === 'expense').reduce((acc, t) => {
            acc[t.category] = (acc[t.category] || 0) + t.amount;
            return acc;
        }, {});

        // Kalkulasi Produktivitas
        const projectsCompleted = projects.filter(p => p.status === 'selesai').length;
        const totalProjectValue = projects.reduce((sum, p) => sum + p.price, 0);
        const avgProjectValue = projects.length > 0 ? totalProjectValue / projects.length : 0;

        // Data untuk chart (ini versi sederhana, bisa dibuat lebih kompleks)
        const chartData = {
            labels: period === 'monthly' ? ['W1', 'W2', 'W3', 'W4'] : ['Start', 'Mid', 'End'],
            income: [income * 0.25, income * 0.5, income * 0.25],
            expense: [expense * 0.3, expense * 0.4, expense * 0.3]
        };
        
        const clientLeaderboard = Object.entries(incomeByClient).map(([name, revenue]) => ({ name, revenue }));

        // Kirim semua data yang sudah diolah
        res.json({
            income,
            expense,
            net: income - expense,
            incomeByClient,
            expenseByCategory,
            projectsCompleted,
            avgProjectValue: Math.round(avgProjectValue),
            avgTimeToComplete: 30, // Placeholder
            clients: clientLeaderboard,
            chartData
        });

    } catch (error) {
        console.error("Report Error:", error);
        res.status(500).json({ message: "Gagal membuat laporan" });
    }
};