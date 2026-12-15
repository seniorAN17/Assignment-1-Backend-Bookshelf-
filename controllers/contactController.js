const fs = require('fs');
const path = require('path');

// Path to the file where messages are stored
const messagesFile = path.join(__dirname, '..', 'data', 'messages.json');

// GET /contact: show the page with the form
function getContact(req, res) {
  res.sendFile(path.join(__dirname, '..', 'views', 'contact.html'));
}

// POST /contact: handle the submitted form
function postContact(req, res) {
  // Form data is in req.body (thanks to express.urlencoded)
  console.log(req.body);
  const name = req.body.name;
  const email = req.body.email;
  const message = req.body.message;

  // Validation: every field must exist and not be empty
  if (!name || !email || !message || !name.trim() || !email.trim() || !message.trim()) {
    res.status(400).send('400 Bad Request: name, email and message are required');
    return;
  }

  try {
    // 1. Read old messages from the file
    let messages = [];
    const oldData = fs.readFileSync(messagesFile, 'utf8');
    if (oldData.trim() !== '') {
      messages = JSON.parse(oldData);
    }

    // 2. Add the new message to the list (old ones stay)
    messages.push({
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
      date: new Date().toISOString()
    });

    // 3. Write the whole list back to the file
    fs.writeFileSync(messagesFile, JSON.stringify(messages, null, 2));

    res.send('<h2>Thank you! Your message was saved.</h2><p><a href="/contact">Back to Contact</a> | <a href="/">Home</a></p>');
  } catch (err) {
    console.log(err);
    res.status(500).send('500 Internal Server Error');
  }
}

module.exports = { getContact, postContact };
