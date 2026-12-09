// Import built-in Node.js modules (no Express in this assignment)
const http = require('http'); // creates the web server
const fs = require('fs');     // reads files from disk
const path = require('path'); // builds file paths that work on any OS

const PORT = 3000;

// This function reads a file and sends it to the browser.
// filePath    - which file to read
// contentType - what kind of file it is (HTML, CSS...)
// statusCode  - 200 for normal pages, 404 for "not found"
function sendFile(res, filePath, contentType, statusCode) {
  fs.readFile(filePath, function (err, data) {
    if (err) {
      // The file could not be read -> 500 Internal Server Error
      res.writeHead(500, { 'Content-Type': 'text/plain' });
      res.end('500 Internal Server Error');
      return;
    }
    // The file was read successfully -> send it
    res.writeHead(statusCode, { 'Content-Type': contentType });
    res.end(data);
  });
}

// This function runs every time the browser sends a request
const server = http.createServer(function (req, res) {
  // Log every request: method (GET) and URL (/about)
  console.log(req.method + ' ' + req.url);

  // Remove the query part, so "/about?x=1" becomes "/about"
  const url = req.url.split('?')[0];

  if (url === '/') {
    // Home page
    sendFile(res, path.join(__dirname, 'views', 'index.html'), 'text/html', 200);
  } else if (url === '/about') {
    // About page
    sendFile(res, path.join(__dirname, 'views', 'about.html'), 'text/html', 200);
  } else if (url === '/contact') {
    // Contact page
    sendFile(res, path.join(__dirname, 'views', 'contact.html'), 'text/html', 200);
  } else if (url === '/style.css') {
    // CSS file used by all pages
    sendFile(res, path.join(__dirname, 'public', 'style.css'), 'text/css', 200);
  } else {
    // Any other URL -> 404 page
    sendFile(res, path.join(__dirname, 'views', '404.html'), 'text/html', 404);
  }
});

// Start the server and wait for requests
server.listen(PORT, function () {
  console.log('Server is running at http://localhost:' + PORT);
});
