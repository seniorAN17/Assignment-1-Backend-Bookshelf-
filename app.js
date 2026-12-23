// app.js only sets up the app: middleware, routes, error handling.
// The real work is done in routes/ and controllers/.

require('dotenv').config(); // loads DATABASE_URL from the .env file

const express = require('express');
const path = require('path');

const { initDb } = require('./db');
const logger = require('./middleware/logger');
const pagesRoutes = require('./routes/pages');
const contactRoutes = require('./routes/contact');
const searchRoutes = require('./routes/search');
const apiRoutes = require('./routes/api');

const app = express();
const PORT = 3000;

// ---------- Middleware (runs on every request, in this order) ----------
app.use(logger);                                          // our own logger: prints METHOD + URL
app.use(express.static(path.join(__dirname, 'public')));  // serves files from public/ (style.css)
app.use(express.urlencoded({ extended: true }));          // reads HTML form data into req.body
app.use(express.json());                                  // reads JSON from API requests into req.body

// ---------- Routes ----------
app.use('/', pagesRoutes);    // GET /  and  GET /about
app.use('/', contactRoutes);  // GET /contact  and  POST /contact
app.use('/', searchRoutes);   // GET /search  and  GET /item/:id
app.use('/api', apiRoutes);   // all API routes: /api/books, /api/categories ...

// ---------- 404 ----------
// Unknown /api/... URL -> JSON 404
app.use('/api', function (req, res) {
  res.status(404).json({ error: 'API route not found' });
});

// Any other unknown URL -> HTML 404 page
app.use(function (req, res) {
  res.status(404).sendFile(path.join(__dirname, 'views', '404.html'));
});

// ---------- Error-handling middleware (4 parameters, must be LAST) ----------
// Catches errors that nobody handled, for example broken JSON in a request body
app.use(function (err, req, res, next) {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Invalid JSON' });
  }
  console.error(err);
  res.status(500).json({ error: 'Server error' });
});

// ---------- Start ----------
async function start() {
  try {
    await initDb(); // create the tables
  } catch (err) {
    console.error('Database connection failed:', err.message);
    console.error('Check DATABASE_URL in your .env file. The API will return 500 until the database works.');
  }
  app.listen(PORT, function () {
    console.log('Server is running at http://localhost:' + PORT);
  });
}

start();
