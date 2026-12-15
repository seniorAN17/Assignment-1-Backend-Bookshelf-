const path = require('path');

// Send the home page
function getHome(req, res) {
  res.sendFile(path.join(__dirname, '..', 'views', 'index.html'));
}

// Send the about page
function getAbout(req, res) {
  res.sendFile(path.join(__dirname, '..', 'views', 'about.html'));
}

module.exports = { getHome, getAbout };
