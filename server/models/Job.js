const pool = require("../config/db");

class Job {
  static async getAll() {
    const result = await pool.query(
      `SELECT j.job_id, j.title, j.description, j.location, j.employment_type,
              j.salary_range, j.experience_level, j.skills_required,
              j.posted_at, j.deadline, r.recruiter_id, r.company_name
       FROM jobs j
       LEFT JOIN recruiters r ON j.recruiter_id = r.recruiter_id`
    );
    return result.rows;
  }

  static async findById(jobId) {
    const result = await pool.query("SELECT * FROM jobs WHERE job_id = $1", [jobId]);
    return result.rows[0];
  }

  static async create({ title, description, location, employment_type, salary_range, experience_level, skills_required, recruiter_id, deadline }) {
    const result = await pool.query(
      `INSERT INTO jobs (title, description, location, employment_type, salary_range, experience_level, skills_required, recruiter_id, deadline)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING *`,
      [title, description, location, employment_type, salary_range, experience_level, skills_required, recruiter_id, deadline]
    );
    return result.rows[0];
  }
}

module.exports = Job;
