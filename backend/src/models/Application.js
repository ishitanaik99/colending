const { query } = require('../config/database');
const { generateAppNumber } = require('../utils/helpers');

class Application {
  static async findAll({ page = 1, limit = 20, status, stage, partner_id } = {}) {
    const offset = (page - 1) * limit;
    const conditions = [];
    const params = [];
    let idx = 1;

    if (status) { conditions.push(`a.status = $${idx++}`); params.push(status); }
    if (stage) { conditions.push(`a.current_stage = $${idx++}`); params.push(stage); }
    if (partner_id) { conditions.push(`a.partner_id = $${idx++}`); params.push(partner_id); }

    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';

    const sql = `
      SELECT a.*, p.name AS partner_name
      FROM applications a
      LEFT JOIN partners p ON a.partner_id = p.id
      ${where}
      ORDER BY a.created_at DESC
      LIMIT $${idx++} OFFSET $${idx}
    `;
    params.push(limit, offset);

    const countSql = `SELECT COUNT(*) FROM applications a ${where}`;
    const [result, countResult] = await Promise.all([
      query(sql, params),
      query(countSql, params.slice(0, params.length - 2)),
    ]);

    return {
      data: result.rows,
      total: parseInt(countResult.rows[0].count, 10),
      page,
      limit,
    };
  }

  static async findById(id) {
    const sql = `
      SELECT a.*, p.name AS partner_name
      FROM applications a
      LEFT JOIN partners p ON a.partner_id = p.id
      WHERE a.id = $1
    `;
    const result = await query(sql, [id]);
    return result.rows[0] || null;
  }

  static async findByNumber(applicationNumber) {
    const result = await query(
      'SELECT * FROM applications WHERE application_number = $1',
      [applicationNumber]
    );
    return result.rows[0] || null;
  }

  static async create(data) {
    const appNumber = generateAppNumber();
    const sql = `
      INSERT INTO applications
        (application_number, customer_name, customer_pan, customer_email,
         customer_phone, partner_id, loan_amount, loan_purpose, loan_tenure,
         status, current_stage, assigned_to, remarks)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)
      RETURNING *
    `;
    const values = [
      appNumber,
      data.customer_name,
      data.customer_pan,
      data.customer_email,
      data.customer_phone,
      data.partner_id,
      data.loan_amount,
      data.loan_purpose,
      data.loan_tenure,
      data.status || 'pending',
      data.current_stage || 'intake',
      data.assigned_to,
      data.remarks,
    ];
    const result = await query(sql, values);
    return result.rows[0];
  }

  static async update(id, data) {
    const fields = [];
    const values = [];
    let idx = 1;

    const allowed = [
      'customer_name', 'customer_pan', 'customer_email', 'customer_phone',
      'partner_id', 'loan_amount', 'loan_purpose', 'loan_tenure',
      'interest_rate', 'status', 'current_stage', 'bre_score',
      'offer_amount', 'sanctioned_amount', 'disbursed_amount',
      'disbursement_date', 'rejection_reason', 'assigned_to', 'remarks',
    ];

    for (const key of allowed) {
      if (data[key] !== undefined) {
        fields.push(`${key} = $${idx++}`);
        values.push(data[key]);
      }
    }

    if (!fields.length) return this.findById(id);

    fields.push(`updated_at = NOW()`);
    values.push(id);

    const sql = `UPDATE applications SET ${fields.join(', ')} WHERE id = $${idx} RETURNING *`;
    const result = await query(sql, values);
    return result.rows[0];
  }

  static async delete(id) {
    const result = await query('DELETE FROM applications WHERE id = $1 RETURNING *', [id]);
    return result.rows[0];
  }

  static async getStats() {
    const sql = `
      SELECT
        COUNT(*) AS total,
        COUNT(*) FILTER (WHERE status = 'pending') AS pending,
        COUNT(*) FILTER (WHERE status = 'approved') AS approved,
        COUNT(*) FILTER (WHERE status = 'rejected') AS rejected,
        COUNT(*) FILTER (WHERE status = 'disbursed') AS disbursed,
        COALESCE(SUM(loan_amount), 0) AS total_loan_amount,
        COALESCE(SUM(disbursed_amount), 0) AS total_disbursed
      FROM applications
    `;
    const result = await query(sql);
    return result.rows[0];
  }
}

module.exports = Application;
