// One connection pool for the whole project.
// Controllers import it and use pool.query(...)

const fs = require('fs');
const path = require('path');
const { Pool } = require('pg');

// The connection string comes from the .env file (never written in the code)
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

// Creates the tables: runs the SQL from schema.sql (CREATE TABLE IF NOT EXISTS)
async function initDb() {
  const sql = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
  await pool.query(sql);
  console.log('Database is ready (tables created if they did not exist)');
}

module.exports = { pool, initDb };
