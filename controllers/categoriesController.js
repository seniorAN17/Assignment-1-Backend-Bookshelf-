const { pool } = require('../db');

// GET /api/categories: all genres
async function getAllCategories(req, res) {
  try {
    const result = await pool.query('SELECT id, name, description FROM categories ORDER BY id');
    res.status(200).json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
}

module.exports = { getAllCategories };
