const { query } = require('../config/database');

const getOverview = async () => {
  const sql = `
    SELECT
      COUNT(*) AS total_applications,
      COUNT(*) FILTER (WHERE status = 'pending') AS pending,
      COUNT(*) FILTER (WHERE status = 'approved') AS approved,
      COUNT(*) FILTER (WHERE status = 'rejected') AS rejected,
      COUNT(*) FILTER (WHERE status = 'disbursed') AS disbursed,
      COALESCE(SUM(loan_amount), 0) AS total_loan_value,
      COALESCE(SUM(disbursed_amount), 0) AS total_disbursed,
      COALESCE(AVG(loan_amount), 0) AS avg_loan_amount,
      ROUND(
        COUNT(*) FILTER (WHERE status = 'approved')::numeric /
        NULLIF(COUNT(*) FILTER (WHERE status IN ('approved','rejected')), 0) * 100, 2
      ) AS approval_rate
    FROM applications
  `;
  const result = await query(sql);
  return result.rows[0];
};

const getTrends = async (period = '30d') => {
  const days = period === '7d' ? 7 : period === '90d' ? 90 : 30;
  const sql = `
    SELECT
      DATE_TRUNC('day', created_at) AS date,
      COUNT(*) AS applications,
      COALESCE(SUM(loan_amount), 0) AS volume,
      COUNT(*) FILTER (WHERE status = 'approved') AS approved
    FROM applications
    WHERE created_at >= NOW() - INTERVAL '${days} days'
    GROUP BY DATE_TRUNC('day', created_at)
    ORDER BY date ASC
  `;
  const result = await query(sql);
  return result.rows;
};

const getPartnerAnalytics = async () => {
  const sql = `
    SELECT
      p.name AS partner_name,
      p.code AS partner_code,
      COUNT(a.id) AS total_applications,
      COUNT(a.id) FILTER (WHERE a.status = 'approved') AS approved,
      COUNT(a.id) FILTER (WHERE a.status = 'rejected') AS rejected,
      COALESCE(SUM(a.loan_amount), 0) AS total_volume,
      COALESCE(SUM(a.disbursed_amount), 0) AS disbursed_volume
    FROM partners p
    LEFT JOIN applications a ON p.id = a.partner_id
    GROUP BY p.id, p.name, p.code
    ORDER BY total_volume DESC
  `;
  const result = await query(sql);
  return result.rows;
};

const getStageAnalytics = async () => {
  const sql = `
    SELECT
      current_stage AS stage,
      COUNT(*) AS count,
      COALESCE(SUM(loan_amount), 0) AS volume
    FROM applications
    GROUP BY current_stage
    ORDER BY count DESC
  `;
  const result = await query(sql);
  return result.rows;
};

const getTATReport = async () => {
  const sql = `
    SELECT
      a.application_number,
      a.customer_name,
      a.current_stage,
      a.status,
      a.created_at,
      a.updated_at,
      EXTRACT(DAY FROM (a.updated_at - a.created_at))::int AS tat_days
    FROM applications a
    WHERE a.status IN ('approved', 'rejected', 'disbursed')
    ORDER BY a.created_at DESC
    LIMIT 100
  `;
  const result = await query(sql);
  return result.rows;
};

module.exports = { getOverview, getTrends, getPartnerAnalytics, getStageAnalytics, getTATReport };
