-- BookShelf database schema (PostgreSQL)
-- This file is run automatically when the server starts (see db/index.js).

-- Table 1: book genres
CREATE TABLE IF NOT EXISTS categories (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE,
  description TEXT
);

-- Table 2: books (each book belongs to one genre)
CREATE TABLE IF NOT EXISTS books (
  id SERIAL PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  author VARCHAR(150) NOT NULL,
  year INTEGER NOT NULL,
  category_id INTEGER NOT NULL REFERENCES categories(id)
);

-- A few starting genres (skipped if they already exist)
INSERT INTO categories (name, description) VALUES
  ('Fantasy', 'Magic, other worlds and adventures'),
  ('Science Fiction', 'Technology, space and the future'),
  ('Detective', 'Crimes, mysteries and investigations'),
  ('Classic', 'Famous books that have stayed popular for many years')
ON CONFLICT (name) DO NOTHING;
