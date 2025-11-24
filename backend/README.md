# Endurance Backend

Minimal Express + TypeScript backend scaffold for the Endurance frontend. Provides:

- JWT authentication (seed admin user `admin@example.com` / `password`)
- Claims endpoints (list, get, create, submit)
- File upload for claims (stored in `/uploads`)

Quick start

1. cd into the backend folder:

```bash
cd backend
```

2. Install dependencies:

```bash
npm install
```

3. Run in development (auto-restarts):

```bash
npm run dev
```

By default the server runs on port `4000`.

API

- POST `/api/auth/login` { email, password } -> { token, user }
- GET `/api/auth/me` -> user (requires Authorization: Bearer <token>)
- GET `/api/claims` -> list claims (requires auth)
- POST `/api/claims` -> create claim
- GET `/api/claims/:id` -> get claim
- POST `/api/claims/:id/submit` -> mark submitted
- POST `/api/claims/:id/files` (multipart form field `file`) -> upload file

Storage

Data is stored in `data/db.json` and uploads are saved to `uploads/`.
