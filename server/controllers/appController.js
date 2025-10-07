const pool = require("../config/db");

// APPLY FOR JOB
exports.applyJob = async (req, res, next) => {
  try {
    const { jobId } = req.body;
    const userId = req.user.id;
    const resumePath = req.file ? req.file.path : null;

    if (!resumePath) return res.status(400).json({ message: "Resume required" });

    const result = await pool.query(
      `INSERT INTO applications (user_id, job_id, applied_at, resume_url, status)
       VALUES($1,$2,NOW(),$3,'applied') RETURNING *`,
      [userId, jobId, resumePath]
    );

    res.json({ message: "Application submitted", application: result.rows[0] });
  } catch (err) {
    next(err);
  }
};

// GET USER APPLICATIONS
exports.getUserApplications = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const result = await pool.query(
      `SELECT a.*, j.title, j.company_name, j.location
       FROM applications a
       JOIN jobs j ON a.job_id=j.job_id
       WHERE a.user_id=$1`,
      [userId]
    );

    res.json(result.rows);
  } catch (err) {
    next(err);
  }
};
