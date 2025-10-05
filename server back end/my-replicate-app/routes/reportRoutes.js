// routes/reportRoutes.js

const express = require('express');
const router = express.Router();


const { getReportData } = require('../controllers/reportController');

const { generateNarrativeReport } = require('../controllers/aiController');

router.get('/', getReportData);

router.post('/narrative-report', generateNarrativeReport);

module.exports = router;