const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
    title: { type: String, required: true },
    client: { type: String, required: true },
    status: { type: String, enum: ['aktif', 'proposal', 'selesai'], default: 'proposal' },
    description: { type: String, default: '' },
    progress: { type: Number, default: 0 },
    deadline: { type: Date, required: true },
    price: { type: Number, required: true },
    paidAmount: { type: Number, default: 0 }, // Ditambahkan dari keuangan.html
    rating: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Project', projectSchema);