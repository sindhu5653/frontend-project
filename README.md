# Role-Based Dashboard (React + Vite)

This is a small demo app implementing authentication and role-based UI using React, Vite, Tailwind CSS, React Hook Form + Zod, and TanStack Query.

Features
- Login page (demo accounts)
- Mock authentication returning a fake JWT and role
- Session stored in localStorage
- Protected dashboard route
- Sidebar menu fetched via TanStack Query based on role

Demo accounts (password is "password")
- super@test.com -> super-admin
- admin@test.com -> admin
- emp@test.com -> employee

Setup
1. Install dependencies:

```powershell
cd c:\Users\user\Desktop\pro-1
npm install
```

2. Run dev server:

```powershell
npm run dev
```

Deploying
- This app can be deployed to Vercel. Link the repo and set the build command to `npm run build` and output directory to `dist`.

Notes
- This is a demo project using a mock API (no backend). The JWT is a base64 string and not secure.
- The assignment originally requested Next.js and TypeScript, but you asked for a Vite + React (JavaScript) version.
