// GET /api/external: takes data from a public API (Open Library) and returns a few fields.
// Optional query: /api/external?q=dune  (default search is "the lord of the rings")

async function getExternal(req, res) {
  // ?q=a&q=b gives an array, so we check that q is really text
  const text = typeof req.query.q === 'string' ? req.query.q.trim() : '';
  const q = text || 'the lord of the rings';
  const url = 'https://openlibrary.org/search.json?limit=5&fields=title,author_name,first_publish_year&q=' + encodeURIComponent(q);

  try {
    // fetch is built into Node.js 18+. The timeout stops waiting after 8 seconds.
    const response = await fetch(url, { signal: AbortSignal.timeout(8000) });

    if (!response.ok) {
      return res.status(502).json({ error: 'External API returned an error' });
    }

    const data = await response.json();

    // Keep only the useful fields
    const books = data.docs.map(function (doc) {
      return {
        title: doc.title,
        author: doc.author_name ? doc.author_name[0] : 'Unknown',
        first_publish_year: doc.first_publish_year || null
      };
    });

    res.status(200).json({ source: 'Open Library', query: q, results: books });
  } catch (err) {
    // The API is down, there is no internet, or the request timed out
    console.error(err.message);
    res.status(502).json({ error: 'External API is unavailable' });
  }
}

module.exports = { getExternal };
