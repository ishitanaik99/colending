const { query } = require('../config/database');

class AuditLog {
  static async findAll({ page = 1, limit = 50, entity_type, entity_id } = {}) {
    const offset = (page - 1) * limit;
    const conditions = [];
    const params = [];
    let idx = 1;

    if (entity_type) { conditions.push(`entity_type = $${idx++}`); params.push(entity_type); }
    if (entity_id) { conditions.push(`entity_id = $${idx++}`); params.push(entity_id); }

    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const sql = `SELECT * FROM audit_log ${where} ORDER BY created_at DESC LIMIT $${idx++} OFFSET $${idx}`;
    params.push(limit, offset);

    const countSql = `SELECT COUNT(*) FROM audit_log ${where}`;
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
    const result = await query('SELECT * FROM audit_log WHERE id = $1', [id]);
    return result.rows[0] || null;
  }

  static async create(data) {
    const sql = `
      INSERT INTO audit_log
        (entity_type, entity_id, action, old_values, new_values, performed_by, ip_address, user_agent)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
      RETURNING *
    `;
    const values = [
      data.entity_type, data.entity_id, data.action,
      data.old_values ? JSON.stringify(data.old_values) : null,
      data.new_values ? JSON.stringify(data.new_values) : null,
      data.performed_by, data.ip_address, data.user_agent,
    ];
    const result = await query(sql, values);
    return result.rows[0];
  }

  static async getRecentActivity(limit = 20) {
    const sql = `
      SELECT * FROM audit_log
      ORDER BY created_at DESC
      LIMIT $1
    `;
    const result = await query(sql, [limit]);
    return result.rows;
  }
}

module.exports = AuditLog;
