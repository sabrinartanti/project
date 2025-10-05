const express = require('express');
const router = express.Router();

// Impor fungsi baru
const { getProjects, createProject, updateProject, deleteProject, getProjectCounts } = require('../controllers/projectController');

router.route('/')
    .get(getProjects)
    .post(createProject);

// Tambahkan route baru ini. Posisinya harus sebelum '/:id'
router.get('/counts', getProjectCounts);

router.route('/:id')
    .put(updateProject)
    .delete(deleteProject);

module.exports = router;