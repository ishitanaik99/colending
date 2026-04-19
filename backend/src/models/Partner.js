const { query } = require('../config/database');

class Partner {
  static async findAll({ page = 1, limit = 20, status } = {}) {
    const offset = (page - 1) * limit;
    const conditions = [];
    const params = [];
    let idx = 1;

    if (status) { conditions.push(`status = $${idx++}`); params.push(status); }

    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const sql = `SELECT * FROM partners ${where} ORDER BY created_at DESC LIMIT $${idx++} OFFSET $${idx}`;
    params.push(limit, offset);

    const countSql = `SELECT COUNT(*) FROM partners ${where}`;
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
    const result = await query('SELECT * FROM partners WHERE id = $1', [id]);
    return result.rows[0] || null;
  }

  static async findByCode(code) {
    const result = await query('SELECT * FROM partners WHERE code = $1', [code]);
    return result.rows[0] || null;
  }

  static async create(data) {
    const sql = `
      INSERT INTO partners
        (name, code, type, status, contact_person, contact_email,
         contact_phone, address, pan, gstin, agreement_date, expiry_date, credit_limit)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)
      RETURNING *
    `;
    const values = [
      data.name, data.code, data.type, data.status || 'active',
      data.contact_person, data.contact_email, data.contact_phone,
      data.address, data.pan, data.gstin, data.agreement_date,
      data.expiry_date, data.credit_limit || 0,
    ];
    const result = await query(sql, values);
    return result.rows[0];
  }

  static async update(id, data) {
    const fields = [];
    const values = [];
    let idx = 1;

    const allowed = [
      'name', 'type', 'status', 'contact_person', 'contact_email',
      'contact_phone', 'address', 'pan', 'gstin', 'agreement_date',
      'expiry_date', 'credit_limit', 'utilised_limit',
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

    const sql = `UPDATE partners SET ${fields.join(', ')} WHERE id = $${idx} RETURNING *`;
    const result = await query(sql, values);
    return result.rows[0];
  }

  static async delete(id) {
    const result = await query('DELETE FROM partners WHERE id = $1 RETURNING *', [id]);
    return result.rows[0];
  }

  static async getStats() {
    const sql = `
      SELECT
        COUNT(*) AS total,
        COUNT(*) FILTER (WHERE status = 'active') AS active,
        COUNT(*) FILTER (WHERE status = 'inactive') AS inactive,
        COALESCE(SUM(credit_limit), 0) AS total_credit_limit,
        COALESCE(SUM(utilised_limit), 0) AS total_utilised
      FROM partners
    `;
    const result = await query(sql);
    return result.rows[0];
  }
}

module.exports = Partner;
