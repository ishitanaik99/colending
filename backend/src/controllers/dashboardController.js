const Application = require('../models/Application');
const Partner = require('../models/Partner');
const AuditLog = require('../models/AuditLog');
const { query } = require('../config/database');

const getDashboardStats = async (req, res, next) => {
  try {
    const [appStats, partnerStats, recentActivity] = await Promise.all([
      Application.getStats(),
      Partner.getStats(),
      AuditLog.getRecentActivity(10),
    ]);

    // Monthly pipeline data
    const pipelineData = await query(`
      SELECT
        current_stage AS stage,
        COUNT(*) AS count,
        COALESCE(SUM(loan_amount), 0) AS amount
      FROM applications
      WHERE created_at >= NOW() - INTERVAL '30 days'
      GROUP BY current_stage
    `);

    // Partner volume
    const partnerVolume = await query(`
      SELECT p.name AS partner_name, COUNT(a.id) AS count, COALESCE(SUM(a.loan_amount), 0) AS volume
      FROM partners p
      LEFT JOIN applications a ON p.id = a.partner_id
        AND a.created_at >= NOW() - INTERVAL '30 days'
      GROUP BY p.id, p.name
      ORDER BY volume DESC
      LIMIT 5
    `);

    res.json({
      success: true,
      data: {
        applications: appStats,
        partners: partnerStats,
        pipeline: pipelineData.rows,
        partnerVolume: partnerVolume.rows,
        recentActivity,
      },
    });
  } catch (error) {
    next(error);
  }
};

const getMetrics = async (req, res, next) => {
  try {
    const stats = await Application.getStats();
    res.json({ success: true, data: stats });
  } catch (error) {
    next(error);
  }
};

module.exports = { getDashboardStats, getMetrics };
