const express = require('express');
const router = express.Router();

const dashboardRoutes = require('./dashboardRoutes');
const applicationRoutes = require('./applicationRoutes');
const masterRoutes = require('./masterRoutes');
const partnerRoutes = require('./partnerRoutes');
const analyticsRoutes = require('./analyticsRoutes');

router.use('/dashboard', dashboardRoutes);
router.use('/applications', applicationRoutes);
router.use('/masters', masterRoutes);
router.use('/partners', partnerRoutes);
router.use('/analytics', analyticsRoutes);

module.exports = router;
