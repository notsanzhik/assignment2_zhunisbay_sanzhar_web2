# Assignment 2: Recipes API

- Student: Zhunisbay Sanzhar
- Group: SE-2537
- Variant: 3 (Recipes)

## Setup

Use Node.js 22 LTS or a newer LTS release.

1. Run `npm install`.
2. Run `npm start` to start the API, or `npm run dev` to restart it automatically when code changes.
3. Open `http://localhost:3000/`. Set the `PORT` environment variable to use another port.

## Endpoints

| Method | Path | Result |
| --- | --- | --- |
| GET | `/` | 200: API information |
| GET | `/api/recipes` | 200: list; optional filter `?difficulty=easy` |
| GET | `/api/recipes/:id` | 200: one recipe; 404 if missing |
| POST | `/api/recipes` | 201: created recipe and Location header |
| PUT | `/api/recipes/:id` | 200: replace editable fields |
| PATCH | `/api/recipes/:id` | 200: update only the fields sent |
| DELETE | `/api/recipes/:id` | 204: deleted, with no response body |

## Architecture

Request ID and logging middleware run first, followed by JSON parsing. The router matches the method and path and applies validation before calling the controller on write routes. The controller calls the model and sends the JSON response. The model holds the recipe rules and reads and writes `data/recipes.json` with `fs/promises`. An unmatched path returns JSON 404, and the final error middleware handles parsing failures and unexpected errors.

## What Express replaced

- `express.Router()` replaces manual URL and method matching.
- `req.params` replaces extracting IDs from URL patterns.
- `req.query` replaces manually parsing the query string.
- `express.json()` replaces reading and parsing the request body manually.
- `res.status()`, `res.json()` and `res.set()` replace manual response serialization and header handling.

## AI assistance

No AI usage