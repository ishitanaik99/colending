const express = require('express');
const router = express.Router();
const {
  getOverview,
  getTrends,
  getPartnerAnalytics,
  getStageAnalytics,
  getTATReport,
} = require('../controllers/analyticsController');

router.get('/', getOverview);
router.get('/trends', getTrends);
router.get('/partners', getPartnerAnalytics);
router.get('/stages', getStageAnalytics);
router.get('/tat', getTATReport);

module.exports = router;
