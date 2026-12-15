# BookShelf

BookShelf is a book catalog where readers can browse books, leave reviews and keep a want-to-read list.
This is Assignment 2: the project from Assignment 1 rewritten with Express.js (routes, controllers, middleware, form handling).

## Author

| Full name | Group |
|-----------|-------|
| Nuraly Askar | IT-2507 |

## Install and run

1. Install Node.js.
2. Open a terminal in the project folder (the one with `app.js`).
3. Run `npm install` (installs Express).
4. Run `npm start` (or `node app.js`).
5. Open http://localhost:3000

## Routes

| Method | Route | Description |
|--------|-------|-------------|
| GET | `/` | Home page |
| GET | `/about` | About the project |
| GET | `/contact` | Contact page with a form (name, email, message) |
| POST | `/contact` | Handles the form: validates and saves the message to `data/messages.json` (400 if a field is missing) |
| GET | `/search?q=...` | Shows the value of query parameter `q` (400 if `q` is missing) |
| GET | `/item/:id` | Shows the value of route parameter `id` |
| any other | | 404 page |

## Project structure

```
bookshelf/
├── public/style.css          shared styles
├── views/                    HTML pages (index, about, contact, 404)
├── routes/                   URL definitions (pages, contact, search)
├── controllers/              handler functions for each route
├── middleware/logger.js      custom logger (method + URL)
├── data/messages.json        saved contact messages
├── app.js                    sets up the app (middleware, routes, 404)
├── package.json
└── README.md
```

## Team contributions

Nuraly Askar did all the work (single-person team).

## Use of AI tools

I used Claude (Anthropic) to generate the starter code and to explain it. I reviewed, tested and edited the code for my project, and I understand how it works.
