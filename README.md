# 3D Portfolio — Next.js Full-Stack App

A single Next.js (App Router) application that contains **both the frontend portfolio and the backend API** in one folder. Connect this repo to Vercel and deploy the whole thing — no separate server needed.

## Tech Stack

- **Frontend**: React 18, Next.js 14, TypeScript, Three.js / React Three Fiber, GSAP
- **Backend**: Next.js Route Handlers (`app/api/`), Prisma ORM
- **Database**: PostgreSQL (Supabase)
- **File storage**: Cloudinary
- **Auth**: JWT (admin panel)

## Project Structure

```text
.
├── app/                    # Next.js App Router
│   ├── page.tsx            # Public 3D portfolio
│   ├── admin/              # Admin panel (login + protected CMS pages)
│   ├── api/                # All backend API route handlers
│   │   ├── auth/           # Admin login / me
│   │   ├── public/         # Public portfolio + contact endpoints
│   │   └── admin/          # Protected CMS CRUD endpoints
│   ├── layout.tsx          # Root layout (imports all global CSS)
│   └── not-found.tsx
├── lib/                    # prisma client, JWT auth, Cloudinary
├── prisma/                 # schema, migrations, seed
├── public/                 # Static assets
└── src/                    # Frontend components, context, admin UI
```

## Getting Started (Local)

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment variables

Create a `.env.local` file (already created locally). At minimum you need:

```env
DATABASE_URL="postgresql://..."
DIRECT_URL="postgresql://..."
JWT_SECRET="your-secret"
ADMIN_EMAIL="admin@portfolio.com"
ADMIN_PASSWORD="AdminPassword123!"

CLOUDINARY_CLOUD_NAME=""
CLOUDINARY_API_KEY=""
CLOUDINARY_API_SECRET=""
```

### 3. Set up the database

```bash
npm run db:generate   # generate Prisma client
npm run db:deploy     # apply migrations
npm run db:seed       # seed admin, projects, skills, etc.
```

### 4. Run the dev server

```bash
npm run dev
```

- Portfolio: `http://localhost:3000`
- Admin panel: `http://localhost:3000/admin`
- API health check: `http://localhost:3000/api/health`

## Deploying to Vercel

1. Push this repo to GitHub (or GitLab/Bitbucket).
2. In Vercel, click **New Project → Import** your repo.
3. Vercel auto-detects Next.js — no build config needed. Default settings:
   - Build command: `npm run build` (also runs `prisma generate`)
   - Output directory: `.next`
4. Add the environment variables in **Project → Settings → Environment Variables**:

| Name | Example |
| --- | --- |
| `DATABASE_URL` | `postgresql://postgres....pooler.supabase.com:6543/postgres?pgbouncer=true` |
| `DIRECT_URL` | `postgresql://postgres....supabase.co:5432/postgres` |
| `JWT_SECRET` | a long random string |
| `ADMIN_EMAIL` | `admin@portfolio.com` |
| `ADMIN_PASSWORD` | your admin password |
| `CLOUDINARY_CLOUD_NAME` | your Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | your Cloudinary API key |
| `CLOUDINARY_API_SECRET` | your Cloudinary API secret |

5. Deploy. Once built, run migrations against your production database:

```bash
# In a local terminal pointed at the production DATABASE_URL
npm run db:deploy
npm run db:seed   # one-time, to create the admin + starter content
```

> **Note:** After deploying, any new Prisma schema changes require a migration. Run
> `npx prisma migrate dev` locally, commit the generated migration folder, then
> redeploy (or run `npm run db:deploy` on the production DB).

## Admin Login

- URL: `https://your-app.vercel.app/admin/login`
- Default credentials come from `ADMIN_EMAIL` / `ADMIN_PASSWORD` (set on first `db:seed`).

## Scripts

```bash
npm run dev          # start dev server
npm run build        # prisma generate + next build
npm run start        # start production server
npm run lint         # eslint
npm run db:generate  # generate Prisma client
npm run db:migrate   # create/apply migrations (dev)
npm run db:deploy    # apply migrations (production)
npm run db:seed      # seed database
npm run db:studio    # Prisma Studio UI
```
