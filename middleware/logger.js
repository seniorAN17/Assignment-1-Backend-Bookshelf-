// Custom middleware: runs before every route and prints the method and URL.
function logger(req, res, next) {
  console.log(req.method + ' ' + req.url);
  next(); // IMPORTANT: pass the request on, otherwise the page never loads
}

module.exports = logger;
