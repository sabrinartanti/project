const express = require('express');
const router = express.Router();
const {
  generateDescription,
  analyzeRisk,
  getFinancialInsight,
  generateNarrativeReport,
  getFinancialStrategy,
  getOpportunityAnalysis,
  handleChat
} = require('../controllers/aiController');

router.post('/generate-description', generateDescription);
router.post('/analyze-risk', analyzeRisk);
router.post('/financial-insight', getFinancialInsight);
router.post('/narrative-report', generateNarrativeReport);
router.post('/strategy', getFinancialStrategy);
router.post('/opportunity', getOpportunityAnalysis);
router.post('/chat', handleChat);

module.exports = router;