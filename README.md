# OpenShelf — Week 3 React Library Catalog

This is the React/Vite frontend for the NestJS Library Management System.

## Features

- Fetches books from `GET /books`
- Fetches genres from `GET /genres`
- Searches by title or author using a 400ms debounce
- Filters by genre using the `genreId` query parameter
- Book detail route at `/books/:id`
- Loading skeletons, error messages and empty states
- Responsive book-card grid
- Optional client-side sorting by title or author
- Bootstrap 5 plus custom responsive styling

## Requirements

- Node.js 18+ (Node.js 20 LTS or newer recommended)
- The NestJS API running locally on port 3000

## Setup

From this `client` directory:

```bash
npm install
```

The included `.env` points to the local NestJS API:

```env
VITE_API_URL=http://localhost:3000
```

If your API uses a different host or port, update `VITE_API_URL`. Restart the Vite server after changing the environment file.

Start the frontend:

```bash
npm run dev
```

Open `http://localhost:5173`.

Create a production build:

```bash
npm run build
```

The production files are generated in `dist/`.

## Backend requirements

The frontend expects these NestJS endpoints:

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/books` | List books |
| GET | `/books?search=harry` | Search by title or author |
| GET | `/books?genreId=1` | Filter by genre |
| GET | `/books/:id` | Get one book |
| GET | `/genres` | List genres |

The books endpoint should accept `search`, `genreId`, `page`, and `limit` query parameters. The genres endpoint should return genre records containing at least `id` and `name`.

The frontend accepts a plain array response or common wrapped list formats such as `{ "data": [] }`, `{ "items": [] }`, and `{ "data": { "items": [] } }`.

A book should contain `id`, `title`, `author`, and ideally `isbn`, `totalCopies`, `availableCopies`, and a related `genre` object (or `genreName`). Optional `description`, `coverUrl`, and publication-year fields are also displayed when present.

## CORS

In `api/src/main.ts`, enable CORS before starting the Nest app:

```ts
app.enableCors();
```

For local development, the React app runs on port `5173` and the API on port `3000`, so the browser needs CORS permission.

## Important

- Do not commit real secrets. The included `.env` contains only a local API URL, not credentials. If your course or repository policy excludes all `.env` files, commit `.env.example` and create `.env` locally.
- This client does not create or modify backend data. It consumes the NestJS API.
- If your NestJS app uses a global prefix such as `/api`, update `VITE_API_URL` to include it, for example `http://localhost:3000/api`.
