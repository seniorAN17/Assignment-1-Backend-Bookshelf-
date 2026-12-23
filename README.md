# BookShelf

BookShelf is a book catalog where readers can browse books, leave reviews and keep a want-to-read list.
Assignment 3 adds a PostgreSQL database and a JSON CRUD API to the Express project from Assignment 2.

## Author

| Full name | Group |
|-----------|-------|
| Nuraly Askar | IT-2507 |

## Database setup and run

1. Install Node.js (v18 or newer) and PostgreSQL.
2. Create an empty database named `bookshelf`:
   - in pgAdmin: right click on Databases, Create, Database, name `bookshelf`;
   - or in the terminal: `psql -U postgres -c "CREATE DATABASE bookshelf;"`
3. Copy `.env.example` to `.env` (Windows: `copy .env.example .env`) and put your own PostgreSQL password:
   ```
   DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/bookshelf
   ```
4. Run `npm install`.
5. Run `npm start` and open http://localhost:3000

The tables are created automatically when the server starts (`CREATE TABLE IF NOT EXISTS`, the same SQL is saved in `db/schema.sql`). Four starting genres are added to `categories`.
The `.env` file is not submitted, only `.env.example`.

## Database structure

Two related tables: each book belongs to one category (genre).

**categories**

| Column | Type | Notes |
|--------|------|-------|
| id | SERIAL | primary key |
| name | VARCHAR(100) | unique, not null |
| description | TEXT | |

**books**

| Column | Type | Notes |
|--------|------|-------|
| id | SERIAL | primary key |
| title | VARCHAR(200) | not null |
| author | VARCHAR(150) | not null |
| year | INTEGER | not null |
| category_id | INTEGER | foreign key to `categories(id)`, not null |

ER diagram: `docs/er-diagram.png`

![ER diagram](docs/er-diagram.png)

## API routes

| Method | Route | Description | Success status |
|--------|-------|-------------|----------------|
| GET | `/api/books` | All books sorted by id, with the category name (JOIN) | 200 |
| GET | `/api/books/:id` | One book by id | 200 |
| POST | `/api/books` | Create a book (JSON body) | 201 |
| PUT | `/api/books/:id` | Update a book (JSON body) | 200 |
| DELETE | `/api/books/:id` | Delete a book | 200 |
| GET | `/api/categories` | All categories | 200 |
| GET | `/api/info` | Project information (name, team, version) | 200 |
| GET | `/api/external` | Data from Open Library (optional `?q=dune`) | 200 |

Example body for POST and PUT:

```json
{ "title": "Dune", "author": "Frank Herbert", "year": 1965, "category_id": 2 }
```

Errors are always JSON: `{ "error": "..." }`

| Status | When |
|--------|------|
| 400 | invalid id, missing or wrong fields, category does not exist, broken JSON |
| 404 | book not found, or unknown `/api/...` route |
| 500 | database or server error |
| 502 | external API is unavailable (`/api/external`) |

Unknown `/api/...` routes return a JSON 404. Other unknown routes return the HTML 404 page.

## External API

`/api/external` calls the public **Open Library** search API (https://openlibrary.org/dev/docs/api/search), selects `title`, `author` and `first_publish_year` of 5 books and returns them as JSON. If Open Library does not answer, the server returns status 502 with a JSON error.

## Pages and other routes (from Assignment 2)

| Method | Route | Description |
|--------|-------|-------------|
| GET | `/` | Home page |
| GET | `/about` | About page |
| GET | `/contact` | Contact form |
| POST | `/contact` | Validates the form (400) and saves the message to `data/messages.json` |
| GET | `/search?q=...` | Shows query parameter `q` (400 if missing) |
| GET | `/item/:id` | Shows route parameter `id` |

## Project structure

```
bookshelf/
├── controllers/     functions for pages, contact, search and the API (books, categories, info, external)
├── routes/          URL definitions (pages, contact, search, api)
├── middleware/      logger.js
├── db/              index.js (connection pool), schema.sql
├── docs/            er-diagram.png
├── data/            messages.json (contact form messages)
├── public/          style.css
├── views/           HTML pages
├── .env.example
├── postman_collection.json
├── app.js
├── package.json
└── README.md
```

## Testing

Import `postman_collection.json` into Postman, start the server and run the folders in order (Success cases, Error cases, Delete). The collection includes error cases: invalid id, missing fields, not found, broken JSON and an unknown API route.

## Team contributions

Nuraly Askar did all the work (single-person team).

## Use of AI tools

I used Claude (Anthropic) to generate the starter code and to explain it. I reviewed, tested and edited the code for my project, and I understand how it works.
