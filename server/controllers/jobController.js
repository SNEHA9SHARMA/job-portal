const pool = require("../config/db");

// GET ALL JOBS / SEARCH BY KEYWORD
exports.getJobs = async (req, res, next) => {
  try {
    const { keyword } = req.query;
    let query = `SELECT j.*, r.company_name FROM jobs j LEFT JOIN recruiters r ON j.recruiter_id=r.recruiter_id`;
    let params = [];

    if (keyword) {
      query += ` WHERE j.title ILIKE $1 OR j.description ILIKE $1 OR j.skills_required ILIKE $1`;
      params.push(`%${keyword}%`);
    }

    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (err) {
    next(err);
  }
};

// CREATE JOB (recruiter only)
exports.createJob = async (req, res, next) => {
  try {
    const { title, description, location, employment_type, salary_range, skills_required, experience_level, deadline } = req.body;
    const recruiterId = req.user.recruiterId;

    const result = await pool.query(
      `INSERT INTO jobs (title, description, location, employment_type, salary_range, skills_required, experience_level, recruiter_id, posted_at, deadline)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,NOW(),$9) RETURNING *`,
      [title, description, location, employment_type, salary_range, skills_required, experience_level, recruiterId, deadline]
    );

    res.status(201).json({ message: "Job posted successfully", job: result.rows[0] });
  } catch (err) {
    next(err);
  }
};
