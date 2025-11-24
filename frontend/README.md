# Endurance

Frontend scaffold using React + TypeScript, Mantine UI and utility libraries.

Features added by scaffold:
- Mantine UI provider and theme (light/dark support entrypoint available in `src/theme.ts`).
- Authentication context (`src/context/AuthProvider.tsx`) with token storage in `localStorage`.
- Axios API client (`src/lib/api.ts`) and services for `auth` and `claims` (`src/lib/services/*`).
- Login page at `/login` using `react-hook-form` + `zod` validation.
- Protected routes for `/claims` and `/claims/:id`.
- File upload component and Submit-for-payment drawer (`src/components/SubmitPayment/*`).
- Toast notifications with `react-toastify`.

What you still need to provide:
- Backend API endpoints (base URL via `VITE_API_BASE` env var), expected endpoints used by the frontend:
	- POST `/api/auth/login` -> { token, user }
	- GET `/api/auth/me` -> { user }
	- GET `/api/claims` -> list
	- GET `/api/claims/:id` -> claim details
	- POST `/api/claims/:id/submit-payment` -> multipart form upload

Quick start
1. Copy `.env.example` to `.env` and set `VITE_API_BASE`.
2. Install deps:

```zsh
cd /Users/madhukunwar/Desktop/Endurance
npm install
```

3. Run dev server:

```zsh
npm run dev
```

Next steps
- Hook up backend and confirm payload shapes. Update services in `src/lib/services` if needed.
- Add further pages and polish components to match the provided screenshots. The major layout pieces are already implemented.

