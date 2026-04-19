const express = require('express');
const router = express.Router();
const { getDashboardStats, getMetrics } = require('../controllers/dashboardController');

router.get('/', getDashboardStats);
router.get('/metrics', getMetrics);

module.exports = router;
