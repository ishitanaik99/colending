const { query } = require('../config/database');

class Document {
  static async findAll({ page = 1, limit = 20, application_id, status } = {}) {
    const offset = (page - 1) * limit;
    const conditions = [];
    const params = [];
    let idx = 1;

    if (application_id) { conditions.push(`application_id = $${idx++}`); params.push(application_id); }
    if (status) { conditions.push(`status = $${idx++}`); params.push(status); }

    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const sql = `SELECT * FROM documents ${where} ORDER BY created_at DESC LIMIT $${idx++} OFFSET $${idx}`;
    params.push(limit, offset);

    const countSql = `SELECT COUNT(*) FROM documents ${where}`;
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
    const result = await query('SELECT * FROM documents WHERE id = $1', [id]);
    return result.rows[0] || null;
  }

  static async findByApplicationId(applicationId) {
    const result = await query(
      'SELECT * FROM documents WHERE application_id = $1 ORDER BY created_at DESC',
      [applicationId]
    );
    return result.rows;
  }

  static async create(data) {
    const sql = `
      INSERT INTO documents
        (application_id, document_type, document_name, file_path, file_size, mime_type, status, remarks)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
      RETURNING *
    `;
    const values = [
      data.application_id, data.document_type, data.document_name,
      data.file_path, data.file_size, data.mime_type,
      data.status || 'pending', data.remarks,
    ];
    const result = await query(sql, values);
    return result.rows[0];
  }

  static async update(id, data) {
    const fields = [];
    const values = [];
    let idx = 1;

    const allowed = ['document_type', 'document_name', 'file_path', 'status', 'verified_by', 'verified_at', 'remarks'];

    for (const key of allowed) {
      if (data[key] !== undefined) {
        fields.push(`${key} = $${idx++}`);
        values.push(data[key]);
      }
    }

    if (!fields.length) return this.findById(id);

    fields.push(`updated_at = NOW()`);
    values.push(id);

    const sql = `UPDATE documents SET ${fields.join(', ')} WHERE id = $${idx} RETURNING *`;
    const result = await query(sql, values);
    return result.rows[0];
  }

  static async delete(id) {
    const result = await query('DELETE FROM documents WHERE id = $1 RETURNING *', [id]);
    return result.rows[0];
  }
}

module.exports = Document;
