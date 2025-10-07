// db.js
const { Pool } = require("pg");

// Create a connection pool
const pool = new Pool({
  user: "postgres",           // your DB username
  host: "localhost",
  database: "job_portal",     // your DB name
  password: "Aks27han!",      // your DB password
  port: 5432,
});

pool.on("connect", () => {
  console.log("✅ Connected to PostgreSQL database");
});

pool.on("error", (err) => {
  console.error("❌ Unexpected error on idle client", err);
});

module.exports = pool;
