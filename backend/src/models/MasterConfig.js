const { query } = require('../config/database');

class MasterConfig {
  static async findAll({ page = 1, limit = 50, category, is_active } = {}) {
    const offset = (page - 1) * limit;
    const conditions = [];
    const params = [];
    let idx = 1;

    if (category) { conditions.push(`category = $${idx++}`); params.push(category); }
    if (is_active !== undefined) { conditions.push(`is_active = $${idx++}`); params.push(is_active); }

    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const sql = `SELECT * FROM master_configs ${where} ORDER BY category, config_name LIMIT $${idx++} OFFSET $${idx}`;
    params.push(limit, offset);

    const countSql = `SELECT COUNT(*) FROM master_configs ${where}`;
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
    const result = await query('SELECT * FROM master_configs WHERE id = $1', [id]);
    return result.rows[0] || null;
  }

  static async findByKey(key) {
    const result = await query('SELECT * FROM master_configs WHERE config_key = $1', [key]);
    return result.rows[0] || null;
  }

  static async getByCategory(category) {
    const result = await query(
      'SELECT * FROM master_configs WHERE category = $1 AND is_active = true ORDER BY config_name',
      [category]
    );
    return result.rows;
  }

  static async create(data) {
    const sql = `
      INSERT INTO master_configs
        (category, config_name, config_key, config_value, phase, description, is_active)
      VALUES ($1,$2,$3,$4,$5,$6,$7)
      RETURNING *
    `;
    const values = [
      data.category, data.config_name, data.config_key,
      data.config_value, data.phase, data.description,
      data.is_active !== undefined ? data.is_active : true,
    ];
    const result = await query(sql, values);
    return result.rows[0];
  }

  static async update(id, data) {
    const fields = [];
    const values = [];
    let idx = 1;

    const allowed = ['category', 'config_name', 'config_value', 'phase', 'description', 'is_active'];

    for (const key of allowed) {
      if (data[key] !== undefined) {
        fields.push(`${key} = $${idx++}`);
        values.push(data[key]);
      }
    }

    if (!fields.length) return this.findById(id);

    fields.push(`updated_at = NOW()`);
    values.push(id);

    const sql = `UPDATE master_configs SET ${fields.join(', ')} WHERE id = $${idx} RETURNING *`;
    const result = await query(sql, values);
    return result.rows[0];
  }

  static async delete(id) {
    const result = await query('DELETE FROM master_configs WHERE id = $1 RETURNING *', [id]);
    return result.rows[0];
  }
}

module.exports = MasterConfig;
