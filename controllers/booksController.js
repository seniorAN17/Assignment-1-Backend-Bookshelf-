const { pool } = require('../db');

// ---------- helpers ----------

// id must be a positive whole number that fits into the database integer
function isValidId(value) {
  return /^\d+$/.test(value) && Number(value) > 0 && Number(value) <= 2147483647;
}

// Checks the JSON body. Returns an error text, or null if everything is fine.
function validateBook(body) {
  const { title, author, year, category_id } = body;

  if (!title || !author || year === undefined || category_id === undefined) {
    return 'title, author, year and category_id are required';
  }
  if (typeof title !== 'string' || typeof author !== 'string' || !title.trim() || !author.trim()) {
    return 'title and author must be non-empty text';
  }
  // same limits as in schema.sql
  if (title.trim().length > 200 || author.trim().length > 150) {
    return 'title or author is too long';
  }
  if (!Number.isInteger(year) || year < 0 || year > 2100) {
    return 'year must be a whole number';
  }
  if (!Number.isInteger(category_id) || category_id <= 0 || category_id > 2147483647) {
    return 'category_id must be a positive whole number';
  }
  return null;
}

// Same SELECT is used in several places: book + category name (JOIN)
// This query connects books with categories by category_id, so I get the category name of each book.
const selectBooks = `
  SELECT books.id, books.title, books.author, books.year,
         books.category_id, categories.name AS category_name
  FROM books
  JOIN categories ON books.category_id = categories.id
`;

// ---------- handlers ----------

// GET /api/books: all books sorted by id, with the category name (JOIN)
async function getAllBooks(req, res) {
  try {
    const result = await pool.query(selectBooks + ' ORDER BY books.id');
    res.status(200).json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
}

// GET /api/books/:id: one book
async function getBookById(req, res) {
  const id = req.params.id;
  if (!isValidId(id)) {
    return res.status(400).json({ error: 'Invalid id' });
  }

  try {
    const result = await pool.query(selectBooks + ' WHERE books.id = $1', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Book not found' });
    }
    res.status(200).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
}

// POST /api/books: create a book
async function createBook(req, res) {
  const problem = validateBook(req.body || {});
  if (problem) {
    return res.status(400).json({ error: problem });
  }
  const { title, author, year, category_id } = req.body;

  try {
    const result = await pool.query(
      'INSERT INTO books (title, author, year, category_id) VALUES ($1, $2, $3, $4) RETURNING id', //This protects from SQL injection by using parameterized queries
      [title.trim(), author.trim(), year, category_id]
    );
    // Return the new book together with its category name
    const created = await pool.query(selectBooks + ' WHERE books.id = $1', [result.rows[0].id]);
    res.status(201).json(created.rows[0]);
  } catch (err) {
    if (err.code === '23503') {
      // 23503 = foreign key violation: this category_id does not exist
      return res.status(400).json({ error: 'Category does not exist' });
    }
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
}

// PUT /api/books/:id: update a book
async function updateBook(req, res) {
  const id = req.params.id;
  if (!isValidId(id)) {
    return res.status(400).json({ error: 'Invalid id' });
  }
  const problem = validateBook(req.body || {});
  if (problem) {
    return res.status(400).json({ error: problem });
  }
  const { title, author, year, category_id } = req.body;

  try {
    const result = await pool.query(
      'UPDATE books SET title = $1, author = $2, year = $3, category_id = $4 WHERE id = $5 RETURNING id',
      [title.trim(), author.trim(), year, category_id, id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Book not found' });
    }
    const updated = await pool.query(selectBooks + ' WHERE books.id = $1', [id]);
    res.status(200).json(updated.rows[0]);
  } catch (err) {
    if (err.code === '23503') {
      return res.status(400).json({ error: 'Category does not exist' });
    }
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
}

// DELETE /api/books/:id: delete a book
async function deleteBook(req, res) {
  const id = req.params.id;
  if (!isValidId(id)) {
    return res.status(400).json({ error: 'Invalid id' });
  }

  try {
    const result = await pool.query('DELETE FROM books WHERE id = $1 RETURNING id', [id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Book not found' });
    }
    res.status(200).json({ message: 'Book deleted', id: result.rows[0].id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
}

module.exports = { getAllBooks, getBookById, createBook, updateBook, deleteBook };
