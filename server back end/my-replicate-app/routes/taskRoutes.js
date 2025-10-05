const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const { updateTaskStatus } = require('../controllers/taskController');
router.put('/:id', auth, updateTaskStatus);
module.exports = router;