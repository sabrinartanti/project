const Project = require('../models/projectModel');

// GET /api/projects - Mendapatkan daftar proyek dengan filter, pencarian, dan urutan
exports.getProjects = async (req, res) => {
    try {
        const { status, search, sort } = req.query;
        let query = {};

        // Filter berdasarkan status (aktif, proposal, selesai)
        if (status) {
            query.status = status;
        }

        // Logika pencarian berdasarkan judul atau klien
        if (search) {
            query.$or = [
                { title: { $regex: search, $options: 'i' } }, // 'i' berarti case-insensitive
                { client: { $regex: search, $options: 'i' } }
            ];
        }

        // Opsi untuk mengurutkan data
        let sortOption = {};
        if (sort === 'az') {
            sortOption.title = 1; // 1 untuk A-Z (ascending)
        } else if (sort === 'oldest') {
            sortOption.deadline = 1; // Urutkan dari deadline terlama
        } else {
            sortOption.deadline = -1; // -1 untuk Z-A (descending), ini default (terbaru)
        }

        const projects = await Project.find(query).sort(sortOption);
        res.status(200).json(projects);

    } catch (error) {
        console.error("Error fetching projects:", error);
        res.status(500).json({ message: 'Server Error saat mengambil proyek', error });
    }
};

// GET /api/projects/counts - Menghitung jumlah proyek untuk setiap status
exports.getProjectCounts = async (req, res) => {
    try {
        const aktif = await Project.countDocuments({ status: 'aktif' });
        const proposal = await Project.countDocuments({ status: 'proposal' });
        const selesai = await Project.countDocuments({ status: 'selesai' });
        res.status(200).json({ aktif, proposal, selesai });
    } catch (error) {
        console.error("Error fetching project counts:", error);
        res.status(500).json({ message: 'Server Error saat menghitung proyek', error });
    }
};


// POST /api/projects - Membuat proyek baru
exports.createProject = async (req, res) => {
    try {
        // Ambil data dari body request dan set status default ke 'proposal'
        const projectData = { ...req.body, status: 'proposal' };
        const newProject = new Project(projectData);
        const savedProject = await newProject.save();
        res.status(201).json(savedProject);
    } catch (error) {
        console.error("Error creating project:", error);
        res.status(400).json({ message: 'Gagal membuat proyek', error });
    }
};

// PUT /api/projects/:id - Mengupdate proyek yang sudah ada
exports.updateProject = async (req, res) => {
    try {
        const updatedProject = await Project.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true } // Opsi ini penting agar Mongoose mengembalikan dokumen yang sudah diupdate
        );
        if (!updatedProject) {
            return res.status(404).json({ message: 'Proyek tidak ditemukan' });
        }
        res.status(200).json(updatedProject);
    } catch (error) {
        console.error("Error updating project:", error);
        res.status(400).json({ message: 'Gagal update proyek', error });
    }
};

// DELETE /api/projects/:id - Menghapus proyek
exports.deleteProject = async (req, res) => {
    try {
        const deletedProject = await Project.findByIdAndDelete(req.params.id);
        if (!deletedProject) {
            return res.status(404).json({ message: 'Proyek tidak ditemukan' });
        }
        res.status(200).json({ message: 'Proyek berhasil dihapus' });
    } catch (error) {
        console.error("Error deleting project:", error);
        res.status(500).json({ message: 'Server Error saat menghapus proyek', error });
    }
};