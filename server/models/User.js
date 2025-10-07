const pool = require("../config/db");

class User {
  static async create({ name, email, password_hash, role, recruiter_id }) {
    const result = await pool.query(
      `INSERT INTO users (name, email, password_hash, role, recruiter_id)
       VALUES ($1,$2,$3,$4,$5) RETURNING *`,
      [name, email, password_hash, role, recruiter_id]
    );
    return result.rows[0];
  }

  static async findByEmail(email) {
    const result = await pool.query(
      "SELECT * FROM users WHERE email = $1",
      [email]
    );
    return result.rows[0];
  }

  static async findById(userId) {
    const result = await pool.query(
      "SELECT * FROM users WHERE user_id = $1",
      [userId]
    );
    return result.rows[0];
  }
}

module.exports = User;
