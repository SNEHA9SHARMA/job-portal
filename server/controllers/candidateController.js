// server/controllers/candidateController.js
const pool = require("../config/db");
const recommender = require("../services/recommender");

// ---------------- CANDIDATE DASHBOARD ----------------
const getCandidateDashboard = async (req, res) => {
  const { candidateId } = req.params;

  try {
    // 1️⃣ Get candidate info
    const candidateRes = await pool.query(
      `SELECT user_id, name, email FROM users WHERE user_id=$1`,
      [candidateId]
    );

    if (candidateRes.rows.length === 0) {
      return res.status(404).json({ message: "Candidate not found" });
    }

    const candidate = candidateRes.rows[0];

    // 2️⃣ Get all applications for this candidate
    const appsRes = await pool.query(
      `SELECT a.application_id, a.job_id, a.status, a.applied_at, j.title, j.company_name, j.location
       FROM applications a
       JOIN jobs j ON a.job_id = j.job_id
       WHERE a.user_id=$1`,
      [candidateId]
    );

    const applications = appsRes.rows;

    // 3️⃣ OPTIONAL: Get AI-based job recommendations for this candidate
    const recommendedJobs = await recommender.getJobsForCandidate(candidateId);

    res.json({ candidate, applications, recommendedJobs });

  } catch (err) {
    console.error("Error fetching candidate dashboard:", err.message);
    res.status(500).json({ message: "Server error" });
  }
};

// ---------------- SEARCH JOBS ----------------
const searchJobs = async (req, res) => {
  const { keyword } = req.query;

  try {
    const result = await pool.query(
      `SELECT j.job_id, j.title, j.description, j.location, j.employment_type, j.salary_range, j.skills_required, r.company_name
       FROM jobs j
       LEFT JOIN recruiters r ON j.recruiter_id = r.recruiter_id
       WHERE j.title ILIKE $1 OR j.description ILIKE $1 OR j.skills_required ILIKE $1`,
      [`%${keyword}%`]
    );

    res.json({ jobs: result.rows });
  } catch (err) {
    console.error("Error searching jobs:", err.message);
    res.status(500).json({ message: "Server error" });
  }
};

// ---------------- SAVE JOB ----------------
const saveJob = async (req, res) => {
  const { userId, jobId } = req.body;

  try {
    // Check if already saved
    const existing = await pool.query(
      `SELECT * FROM saved_jobs WHERE user_id=$1 AND job_id=$2`,
      [userId, jobId]
    );

    if (existing.rows.length > 0) {
      return res.status(400).json({ message: "Job already saved" });
    }

    // Save job
    await pool.query(
      `INSERT INTO saved_jobs (user_id, job_id, saved_at) VALUES ($1, $2, NOW())`,
      [userId, jobId]
    );

    res.json({ message: "Job saved successfully" });
  } catch (err) {
    console.error("Error saving job:", err.message);
    res.status(500).json({ message: "Server error" });
  }
};

// ---------------- GET SAVED JOBS ----------------
const getSavedJobs = async (req, res) => {
  const { userId } = req.params;

  try {
    const result = await pool.query(
      `SELECT j.job_id, j.title, j.company_name, j.location
       FROM saved_jobs s
       JOIN jobs j ON s.job_id = j.job_id
       WHERE s.user_id=$1`,
      [userId]
    );

    res.json({ savedJobs: result.rows });
  } catch (err) {
    console.error("Error fetching saved jobs:", err.message);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  getCandidateDashboard,
  searchJobs,
  saveJob,
  getSavedJobs,
};
