const pool = require("../config/db");

// GET DASHBOARD
exports.getDashboard = async (req, res, next) => {
  const { recruiterId } = req.params;

  try {
    // 1. Get recruiter info
    const recruiterRes = await pool.query(
      `SELECT u.user_id, u.name as recruiter_name, r.company_name
       FROM users u
       JOIN recruiters r ON u.recruiter_id = r.recruiter_id
       WHERE u.recruiter_id = $1`,
      [recruiterId]
    );

    if (recruiterRes.rows.length === 0) {
      return res.status(404).json({ message: "Recruiter not found" });
    }

    const recruiter = recruiterRes.rows[0];

    // 2. Get all jobs posted by this recruiter
    const jobsRes = await pool.query(
      `SELECT j.job_id, j.title, j.description, j.location, j.employment_type, j.salary_range
       FROM jobs j
       WHERE j.recruiter_id = $1`,
      [recruiterId]
    );

    const jobs = jobsRes.rows;

    // 3. For each job, get candidates who applied
    for (let job of jobs) {
      const appsRes = await pool.query(
        `SELECT a.application_id, a.status, u.user_id, u.name, u.email, a.resume_url
         FROM applications a
         JOIN users u ON a.user_id = u.user_id
         WHERE a.job_id = $1`,
        [job.job_id]
      );
      job.applicants = appsRes.rows;
    }

    res.json({ recruiter, jobs });

  } catch (err) {
    console.error("❌ Error fetching recruiter dashboard:", err.message);
    res.status(500).json({ message: "Server error, try again later" });
  }


};

