// GET /search?q=something  -> query parameter (req.query)
function search(req, res) {
  const q = req.query.q;

  // q is missing or empty -> 400
  if (typeof q !== 'string' || !q.trim()) {
    res.status(400).send('400 Bad Request: query parameter q is required');
    return;
  }

  // res.type('text') sends plain text, so it is safe to show the user's input
  res.type('text').send('You searched for: ' + q);
}

// GET /item/5  -> route parameter (req.params)
function getItem(req, res) {
  const id = req.params.id;
  res.type('text').send('Item id: ' + id);
}

module.exports = { search, getItem };
