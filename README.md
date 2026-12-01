# MD. Shahriar Ratul — Personal Portfolio & Admin CMS

**Live Website:** [https://shahriar-ratul-portfolio.vercel.app/](https://shahriar-ratul-portfolio.vercel.app/)

A full-stack developer portfolio and content management system for **MD. Shahriar Ratul** (**Shopify & MERN Stack Developer** based in Dhaka, Bangladesh). Built with **Next.js 16**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **MongoDB Atlas (Mongoose 9)**, **Cloudinary**, and **Framer Motion**.

---

## Table of Contents

- [Project Overview](#project-overview)
- [Main Features](#main-features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Local Installation & Setup](#local-installation--setup)
- [Environment Variables](#environment-variables)
- [MongoDB Atlas Configuration](#mongodb-atlas-configuration)
- [Cloudinary Configuration](#cloudinary-configuration)
- [Development & Production Commands](#development--production-commands)
- [Vercel Deployment](#vercel-deployment)
- [Admin Dashboard Overview](#admin-dashboard-overview)
- [SEO, Structured Data & Indexing](#seo-structured-data--indexing)
- [Security Notes](#security-notes)
- [License](#license)

---

## Project Overview

This application serves both as the public developer portfolio for **MD. Shahriar Ratul** and as a single-admin CMS backed by MongoDB Atlas:

- **Public Portfolio (`/`)**: Displays hero introduction, interactive TypeScript profile card, narrative biography, balanced MERN & Shopify capability matrix, project showcases with full-page screenshot hover scrolling, commercial services, AI journey milestones, work experience & academic timeline, client testimonials, and a validated contact form.
- **Admin Dashboard (`/admin`)**: Protected single-admin console for real-time CRUD management across all portfolio modules, global website/SEO settings, section visibility toggles, Cloudinary media uploads, and contact inquiry management.

---

## Main Features

- **Database-Driven Content with Safe Caching**: Portfolio sections are served from MongoDB Atlas (`ratul_portfolio`) using Next.js Data Cache (`unstable_cache`) and React `cache()`, with instant cache invalidation (`revalidateTag` + `revalidatePath`) whenever an admin update is saved.
- **Non-Destructive Idempotent Defaults**: Safe `$setOnInsert` migration ([migrateDefaults.ts](src/lib/migrateDefaults.ts) and [scripts/seed.mjs](scripts/seed.mjs)) ensures initial portfolio items persist in MongoDB without overwriting or duplicating user-edited records.
- **Optimized Performance & Assets**: Self-hosted Google Fonts (`Plus Jakarta Sans` & `JetBrains Mono`) via `next/font`, AVIF/WebP image optimization via `next/image`, dynamic code-splitting for below-the-fold sections, MongoDB compound indexes, and `prefers-reduced-motion` support.
- **Technical SEO Ready**: Dynamic `generateMetadata()`, canonical URLs, Open Graph & Twitter/X cards, Schema.org JSON-LD (`Person`, `WebSite`, `ProfilePage`), `sitemap.xml`, and `robots.txt` blocking private `/admin`, `/login`, and `/api` paths.
- **Single-Admin Security**: HTTP-only `HS256` JWT session cookies (`jose`), `bcryptjs` password hashing, Next.js Edge/Proxy route protection ([src/proxy.ts](src/proxy.ts)), and Zod request validation across API endpoints.

---

## Technology Stack

- **Framework**: Next.js `16.4.6` (App Router)
- **UI & Language**: React `19.3.0`, TypeScript `5`, Tailwind CSS `v4`
- **Animations & Scroll**: Framer Motion `14.14`, Lenis `1.3`
- **Database**: MongoDB Atlas with Mongoose `9.12`
- **Authentication**: `jose` (JWT), `bcryptjs`
- **Media Storage**: Cloudinary `2.11`
- **Validation & UI Feedback**: Zod `4.6`, Lucide React, Recharts, Sonner

---

## Project Structure

```text
├── public/
│   └── MD_Shahriar_Ratul_CV.pdf        # Resume PDF served from /MD_Shahriar_Ratul_CV.pdf
├── scripts/
│   └── seed.mjs                        # Non-destructive, idempotent DB initialization script
├── src/
│   ├── app/
│   │   ├── (auth)/login/               # Admin login page & noindex layout
│   │   ├── (dashboard)/admin/          # Protected admin pages (projects, skills, services, etc.)
│   │   ├── api/                        # Authenticated & public Route Handlers
│   │   ├── globals.css                 # Tailwind v4 theme tokens & utilities
│   │   ├── layout.tsx                  # Root layout, next/font, and dynamic generateMetadata()
│   │   ├── page.tsx                    # Public portfolio page + JSON-LD structured data
│   │   ├── robots.ts                   # Dynamic robots.txt generator
│   │   └── sitemap.ts                  # Dynamic sitemap.xml generator
│   ├── components/
│   │   ├── admin/                      # Admin UI shell, sidebar, header, modal, image uploader
│   │   ├── portfolio/                  # Public sections (Hero, About, Skills, Projects, etc.)
│   │   └── shared/                     # Brand SVG icons
│   ├── lib/
│   │   ├── apiUtils.ts                 # ObjectId validation, field stripping, cache revalidation
│   │   ├── auth.ts                     # Password hashing & HTTP-only JWT cookie helpers
│   │   ├── defaultData.ts              # Canonical legitimate default portfolio records
│   │   ├── migrateDefaults.ts          # Atomic idempotent migration helper
│   │   ├── mongodb.ts                  # Cached Mongoose connection helper
│   │   ├── portfolioData.ts            # Memoized & tagged Next.js data loader
│   │   ├── siteConfig.ts               # Canonical production site URL resolver
│   │   └── utils.ts                    # Shared className & date formatting helpers
│   ├── models/                         # Mongoose schemas & query indexes
│   ├── proxy.ts                        # Next.js 16 request proxy guarding /admin & /login
│   └── types/                          # Shared TypeScript interfaces
├── .env.example                        # Environment variable template (placeholders only)
├── next.config.ts                      # Image formats, remotePatterns, compression config
└── package.json
```

---

## Prerequisites

- **Node.js** `20+` (verified with `v22.17.0`)
- **npm** `10+`
- A **MongoDB Atlas** cluster (or local MongoDB instance)
- Optional: A **Cloudinary** account for server-side image uploads

---

## Local Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Ratul01921/Shahriar-Ratul-Portfolio.git
   cd Shahriar-Ratul-Portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```
   *(On Windows PowerShell, if script execution policy blocks `npm.ps1`, use `npm.cmd install`.)*

3. **Create `.env.local` from `.env.example`:**
   ```powershell
   Copy-Item .env.example .env.local
   ```
   Fill in your MongoDB Atlas URI, a strong 32+ character `JWT_SECRET`, admin credentials, and optional Cloudinary credentials.

4. **Initialize the database (non-destructive & idempotent):**
   ```bash
   npm run seed
   ```
   This safely creates the initial admin account (if absent) and inserts any missing default portfolio content without deleting or overwriting existing records.

5. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` for the public portfolio and `http://localhost:3000/login` for the Admin Dashboard.

---

## Environment Variables

Configure these variables in `.env.local` locally and in **Vercel Project Settings -> Environment Variables** for production. Never commit `.env.local` or real secrets to Git.

| Variable | Required | Description | Example / Placeholder |
| --- | --- | --- | --- |
| `MONGODB_URI` | **Yes** | MongoDB Atlas connection string targeting `ratul_portfolio` | `mongodb+srv://<username>:<password>@<cluster-url>/ratul_portfolio?retryWrites=true&w=majority` |
| `JWT_SECRET` | **Yes** | 32+ character random secret for `HS256` session signing | `<your_32_character_minimum_random_jwt_secret>` |
| `SESSION_COOKIE_NAME` | Recommended | Cookie name for admin sessions | `ratul_admin_session` |
| `ADMIN_EMAIL` | **Yes** (initial setup) | Single-admin login email | `<your_admin_email>` |
| `ADMIN_PASSWORD` | **Yes** (initial setup) | Single-admin password | `<your_strong_admin_password>` |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical base URL (`https://shahriar-ratul-portfolio.vercel.app` in prod) | `http://localhost:3000` |
| `CLOUDINARY_CLOUD_NAME` | Optional | Cloudinary cloud name for `/api/upload` | `<your_cloudinary_cloud_name>` |
| `CLOUDINARY_API_KEY` | Optional | Cloudinary API key | `<your_cloudinary_api_key>` |
| `CLOUDINARY_API_SECRET` | Optional | Cloudinary API secret | `<your_cloudinary_api_secret>` |

---

## MongoDB Atlas Configuration

1. Create a database user in **MongoDB Atlas -> Database Access** with read/write permissions on `ratul_portfolio`.
2. Under **Network Access**, whitelist your development IP locally and allow `0.0.0.0/0` for Vercel serverless deployments.
3. Ensure `/ratul_portfolio` is specified before `?retryWrites=true` in `MONGODB_URI` so Mongoose does not write to the default `test` database.

---

## Cloudinary Configuration

- Image uploads and deletions in the Admin Dashboard route through `/api/upload` using server-side credentials (`CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`).
- Upload size is capped at **4 MB** per image to remain compatible with Vercel Serverless Function payload limits (`4.5 MB`).
- If Cloudinary variables are omitted, `/api/upload` returns a configuration notice and direct image URLs can still be pasted into Admin forms.

---

## Development & Production Commands

```bash
npm run dev     # Start local Next.js dev server
npm run build   # Build optimized production bundle
npm run start   # Serve production build locally
npm run lint    # Run ESLint across the repository
npm run seed    # Run non-destructive idempotent database initialization
```

---

## Vercel Deployment

1. Push the repository to GitHub (verify `.env.local` is ignored by `.gitignore`).
2. Import the repository into **Vercel** (`Next.js` framework preset).
3. Add all required environment variables from [Environment Variables](#environment-variables) in Vercel, setting `NEXT_PUBLIC_SITE_URL=https://shahriar-ratul-portfolio.vercel.app` (or your custom domain).
4. Ensure MongoDB Atlas **Network Access** permits Vercel connections (`0.0.0.0/0`).
5. Deploy using `npm run build`.

---

## Admin Dashboard Overview

- **Login**: `/login` (public registration is disabled; single-admin only).
- **Protected Console**: `/admin` and `/admin/*` sub-routes (`projects`, `skills`, `services`, `ai-journey`, `experience`, `education`, `testimonials`, `messages`, `about`, `settings`).
- All write endpoints verify the signed HTTP-only JWT cookie via `getSession()` before mutating MongoDB and immediately revalidate public portfolio caches.

---

## SEO, Structured Data & Indexing

- **Metadata**: Dynamic `generateMetadata()` in [src/app/layout.tsx](src/app/layout.tsx) sets `metadataBase`, canonical `/`, Open Graph tags, Twitter/X cards, and `robots` directives.
- **Structured Data**: JSON-LD `@graph` in [src/app/page.tsx](src/app/page.tsx) embeds `Person`, `WebSite`, and `ProfilePage` schemas for **MD. Shahriar Ratul**.
- **Crawler Files**:
  - `/sitemap.xml` generated by [src/app/sitemap.ts](src/app/sitemap.ts).
  - `/robots.txt` generated by [src/app/robots.ts](src/app/robots.ts), allowing `/` and disallowing `/admin`, `/login`, and `/api`.
- Private `/login` and `/admin/*` layouts explicitly set `robots: { index: false, follow: false }`.

---

## Security Notes

- Never commit `.env.local` or expose secrets in logs, client components, or documentation.
- In production (`NODE_ENV === "production"`), hardcoded login fallback credentials are disabled—authentication requires either a valid hashed record in MongoDB's `admins` collection or explicit `ADMIN_EMAIL` / `ADMIN_PASSWORD` environment variables.
- Contact form submissions (`POST /api/messages`) validate inputs with Zod and enforce per-IP rate limiting; inbox reads and modifications require an authenticated admin session.

---

## License

Private personal portfolio repository (`"private": true` in [package.json](package.json)). All rights reserved by MD. Shahriar Ratul.
