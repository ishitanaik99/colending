const { query } = require('../config/database');

class WorkflowStage {
  static async findAll({ page = 1, limit = 20, application_id, status } = {}) {
    const offset = (page - 1) * limit;
    const conditions = [];
    const params = [];
    let idx = 1;

    if (application_id) { conditions.push(`application_id = $${idx++}`); params.push(application_id); }
    if (status) { conditions.push(`status = $${idx++}`); params.push(status); }

    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const sql = `SELECT * FROM workflow_stages ${where} ORDER BY created_at ASC LIMIT $${idx++} OFFSET $${idx}`;
    params.push(limit, offset);

    const countSql = `SELECT COUNT(*) FROM workflow_stages ${where}`;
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
    const result = await query('SELECT * FROM workflow_stages WHERE id = $1', [id]);
    return result.rows[0] || null;
  }

  static async findByApplicationId(applicationId) {
    const result = await query(
      'SELECT * FROM workflow_stages WHERE application_id = $1 ORDER BY created_at ASC',
      [applicationId]
    );
    return result.rows;
  }

  static async create(data) {
    const sql = `
      INSERT INTO workflow_stages
        (application_id, stage_name, status, started_at, completed_at, performed_by, notes)
      VALUES ($1,$2,$3,$4,$5,$6,$7)
      RETURNING *
    `;
    const values = [
      data.application_id, data.stage_name, data.status || 'pending',
      data.started_at, data.completed_at, data.performed_by, data.notes,
    ];
    const result = await query(sql, values);
    return result.rows[0];
  }

  static async update(id, data) {
    const fields = [];
    const values = [];
    let idx = 1;

    const allowed = ['stage_name', 'status', 'started_at', 'completed_at', 'performed_by', 'notes'];

    for (const key of allowed) {
      if (data[key] !== undefined) {
        fields.push(`${key} = $${idx++}`);
        values.push(data[key]);
      }
    }

    if (!fields.length) return this.findById(id);

    fields.push(`updated_at = NOW()`);
    values.push(id);

    const sql = `UPDATE workflow_stages SET ${fields.join(', ')} WHERE id = $${idx} RETURNING *`;
    const result = await query(sql, values);
    return result.rows[0];
  }

  static async delete(id) {
    const result = await query('DELETE FROM workflow_stages WHERE id = $1 RETURNING *', [id]);
    return result.rows[0];
  }
}

module.exports = WorkflowStage;
