const analyticsService = require('../services/analyticsService');

const getOverview = async (req, res, next) => {
  try {
    const data = await analyticsService.getOverview();
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

const getTrends = async (req, res, next) => {
  try {
    const { period = '30d' } = req.query;
    const data = await analyticsService.getTrends(period);
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

const getPartnerAnalytics = async (req, res, next) => {
  try {
    const data = await analyticsService.getPartnerAnalytics();
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

const getStageAnalytics = async (req, res, next) => {
  try {
    const data = await analyticsService.getStageAnalytics();
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

const getTATReport = async (req, res, next) => {
  try {
    const data = await analyticsService.getTATReport();
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getOverview,
  getTrends,
  getPartnerAnalytics,
  getStageAnalytics,
  getTATReport,
};
