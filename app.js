// app.js only sets up the app: middleware and routes.
// The real work is done in routes/ and controllers/.

const express = require('express');
const path = require('path');

const logger = require('./middleware/logger');
const pagesRoutes = require('./routes/pages');
const contactRoutes = require('./routes/contact');
const searchRoutes = require('./routes/search');

const app = express();
const PORT = 3000;

// ---------- Middleware (runs on every request, in this order) ----------
app.use(logger);                                          // our own logger: prints METHOD + URL
app.use(express.static(path.join(__dirname, 'public')));  // serves files from public/ (style.css)
app.use(express.urlencoded({ extended: true }));          // reads form data into req.body

// ---------- Routes ----------
app.use('/', pagesRoutes);    // GET /  and  GET /about
app.use('/', contactRoutes);  // GET /contact  and  POST /contact
app.use('/', searchRoutes);   // GET /search  and  GET /item/:id

// ---------- 404 (must be LAST: it catches every unknown URL) ----------
app.use(function (req, res) {
  res.status(404).sendFile(path.join(__dirname, 'views', '404.html'));
});

app.listen(PORT, function () {
  console.log('Server is running at http://localhost:' + PORT);
});
