const express = require('express');
const router = express.Router();

const booksController = require('../controllers/booksController');
const categoriesController = require('../controllers/categoriesController');
const infoController = require('../controllers/infoController');
const externalController = require('../controllers/externalController');

// Books (CRUD)
router.get('/books', booksController.getAllBooks);
router.get('/books/:id', booksController.getBookById);
router.post('/books', booksController.createBook);
router.put('/books/:id', booksController.updateBook);
router.delete('/books/:id', booksController.deleteBook);

// Categories (second table)
router.get('/categories', categoriesController.getAllCategories);

// Info and external API
router.get('/info', infoController.getInfo);
router.get('/external', externalController.getExternal);

module.exports = router;
