const pool = require("../config/db");

class Application {
  static async apply({ user_id, job_id, resume_url }) {
    const result = await pool.query(
      `INSERT INTO applications (user_id, job_id, applied_at, resume_url)
       VALUES ($1, $2, NOW(), $3) RETURNING *`,
      [user_id, job_id, resume_url]
    );
    return result.rows[0];
  }

  static async getByJob(jobId) {
    const result = await pool.query(
      `SELECT a.application_id, a.status, u.user_id, u.name, u.email, a.resume_url
       FROM applications a
       JOIN users u ON a.user_id = u.user_id
       WHERE a.job_id = $1`,
      [jobId]
    );
    return result.rows;
  }

  static async getByUser(userId) {
    const result = await pool.query(
      `SELECT a.*, j.title, j.location, j.salary_range
       FROM applications a
       JOIN jobs j ON a.job_id = j.job_id
       WHERE a.user_id = $1`,
      [userId]
    );
    return result.rows;
  }

  static async updateStatus(applicationId, status) {
    const result = await pool.query(
      `UPDATE applications SET status = $1 WHERE application_id = $2 RETURNING *`,
      [status, applicationId]
    );
    return result.rows[0];
  }
}

module.exports = Application;
