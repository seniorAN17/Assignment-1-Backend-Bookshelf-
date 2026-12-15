const express = require('express');
const router = express.Router();
const contactController = require('../controllers/contactController');

router.get('/contact', contactController.getContact);   // shows the form
router.post('/contact', contactController.postContact); // handles the form

module.exports = router;
