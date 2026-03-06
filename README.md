# Simple Node.js API for Vercel

This project uses Express.js, layered modular architecture, and a local file-based database (`data/db.json`).

## Architecture

Layered modular architecture:

- `api/*` - route entrypoints (Vercel handlers)
- `src/app.js` - Express app setup
- `src/routes/*.js` - Express route definitions
- `src/modules/*/*.controller.js` - HTTP/request handling
- `src/modules/*/*.service.js` - business rules
- `src/modules/*/*.repository.js` - data access
- `lib/*` - shared utilities (DB + HTTP helpers)

## API routes

- `GET /` - API welcome and route list
- `GET /api/health` - service and local DB health
- `GET /api/users` - list users
- `POST /api/users` - create user
- `GET /api/users/:id` - get user by ID
- `PUT /api/users/:id` - update user
- `DELETE /api/users/:id` - delete user

## Example request

Create user:

```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"John Doe\",\"email\":\"john@example.com\"}"
```

## Run locally

1. Install Vercel CLI globally (if not installed):
   - `npm i -g vercel`
2. Start local dev server:
   - `npm run dev`

## Deploy to Vercel

1. Login:
   - `vercel login`
2. Deploy preview:
   - `vercel`
3. Deploy production:
   - `vercel --prod`

## Notes about local DB

- Data is stored in `data/db.json`
- This is good for simple demos and local development
- For real production apps, use a managed DB (Postgres, MySQL, MongoDB)

