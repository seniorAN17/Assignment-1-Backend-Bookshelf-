const express = require('express');
const router = express.Router();
const searchController = require('../controllers/searchController');

router.get('/search', searchController.search);   // /search?q=harry
router.get('/item/:id', searchController.getItem); // /item/5

module.exports = router;
