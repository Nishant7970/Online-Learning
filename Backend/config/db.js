require('dotenv').config();
const { Pool } = require('pg');

// ================= DATABASE CONNECTION =================
const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASS,
  port: process.env.DB_PORT,
});

// ================= TEST CONNECTION =================
pool.connect()
  .then(() => {
    console.log("✅ PostgreSQL Connected Successfully");
  })
  .catch((err) => {
    console.error("❌ Database Connection Error:", err.message);
  });

module.exports = pool;