# MD. Shahriar Ratul — Personal Portfolio & Secure Admin Ecosystem

[![Next.js](https://img.shields.io/badge/Next.js-16.4-black?style=flat&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-blue?style=flat&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38bdf8?style=flat&logo=tailwindcss)](https://tailwindcss.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB_Atlas-Mongoose_9-47A248?style=flat&logo=mongodb)](https://www.mongodb.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-14-black?style=flat&logo=framer)](https://www.framer.com/motion/)

A production-ready personal developer portfolio and content management system for **MD. Shahriar Ratul** — **Shopify & MERN Stack Developer** based in Dhaka, Bangladesh.

This project delivers a fast, responsive, and animated public portfolio alongside a secure, single-admin dashboard that provides real-time content management backed by MongoDB Atlas and Cloudinary media storage.

---

## 📌 Table of Contents

- [About the Portfolio](#-about-the-portfolio)
- [Technology Stack](#-technology-stack)
- [Key Features](#-key-features)
- [Project Structure](#-project-structure)
- [Installation & Setup (Windows / Cross-Platform)](#-installation--setup)
- [Environment Variables](#-environment-variables)
- [Admin Dashboard Architecture](#-admin-dashboard-architecture)
- [Deployment Guide](#-deployment-guide)
- [Author & Professional Identity](#-author--professional-identity)

---

## 📖 About the Portfolio

The portfolio is structured to showcase professional versatility across two primary domains:

1. **High-Converting Shopify Storefronts**: Custom Shopify Liquid theme development, Online Store 2.0 architectures, configurable sections, dynamic metaobjects, cart optimization, and catalog data migrations.
2. **Modern MERN & Next.js Full-Stack Web Applications**: End-to-end full-stack applications built using React.js, Next.js, Node.js, Express.js, and MongoDB Atlas with clean RESTful APIs and type-safe schemas.
3. **Continuous AI Integration**: Practical milestones in AI agent workflows, prompt orchestration, and modern automated developer tooling.

### Core Public Sections

- **Header / Navigation**: Centered glassmorphic floating pill with fluid scroll tracking and mobile drawer.
- **Hero Section**: Fluid typography with dynamic typewriter role cycling, verified CV download button, and interactive code editor mockup (`ratul.profile.ts`).
- **Professional Narrative (About)**: Verified 4-card metric strip (`2+ Years Experience`, `250+ Websites Built`, `1,000+ Live Store Sales`, `AI & Agents`), concise brand story, and capability checklist.
- **Technical Capabilities (Skills)**: Balanced visual presentation of both MERN Stack and Shopify engineering, 8 core pillar cards with authentic brand icons, and categorized capability tabs.
- **Case Studies & Portfolio (Projects)**: 3-column desktop grid with full-page screenshot hover scrolling (nasir369 style), category filters, live links, and detailed case modal.
- **Core Deliverables (Services)**: Commercial service cards with value proposition metrics and direct contact triggers.
- **AI Journey**: Milestone timeline of practical AI agent integrations and automated development workflows.
- **Trajectory & Milestones (Experience & Education)**: Dual-timeline showcasing agency experience at Softvence Agency (Betopia Group) and computer science studies at Northern University Bangladesh.
- **Client & Colleague Endorsements**: Verified testimonials and partner reviews.
- **Direct Channel (Contact)**: Interactive contact form writing to MongoDB with toast notifications, SLA indicators, and social links.
- **Footer**: Minimalist, uncluttered footer with navigation shortcuts, copyright, and social links.

---

## 🛠️ Technology Stack

### Frontend & Application Architecture
- **Framework**: [Next.js 16.4.6](https://nextjs.org/) (App Router, Turbopack, Webpack mode)
- **Library**: [React 19.3.0](https://react.dev/)
- **Language**: [TypeScript 5](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) & PostCSS
- **Animations**: [Framer Motion 14.14](https://www.framer.com/motion/) & [Lenis](https://lenis.darkroom.engineering/) (Smooth Scroll)
- **Icons**: [Lucide React](https://lucide.dev/) & Custom SVG Brand Icons
- **Notifications**: [Sonner](https://sonner.emilkowal.ski/)

### Backend, Database & Storage
- **Database**: [MongoDB Atlas](https://www.mongodb.com/atlas) with [Mongoose 9.12](https://mongoosejs.com/)
- **Authentication**: `bcryptjs` (password hashing with 12 salt rounds) & `jose` (stateless edge JWT validation)
- **Session Management**: Secure HTTP-only cookies
- **Media & File Storage**: [Cloudinary](https://cloudinary.com/) (server-side signed asset uploads)
- **Validation**: [Zod](https://zod.dev/)

---

## ✨ Key Features

- **Balanced Dual Identity**: Equal visual prominence given to both MERN Stack development and Shopify theme engineering.
- **Full-Page Screenshot Hover Scroll**: When hovering over project cards, full-page store screenshots smoothly scroll from top to bottom (nasir369 style) and return gracefully on mouse-leave.
- **Zero Fake Metrics**: Progress bars and arbitrary percentages ("95%", "80%") are strictly omitted in favor of production-tested capability badges.
- **Non-Intrusive Custom Cursor**: Smooth spring-animated trailing cursor follower on desktops, automatically disabled on touch devices for maximum mobile performance.
- **Secure Admin Panel (`/admin`)**: Single-admin console protected by HTTP-only JWT cookies and Next.js middleware, allowing real-time CRUD management for projects, skills, services, AI journey items, experience, education, testimonials, and incoming client messages.
- **Working Contact System**: Directly connected to MongoDB Atlas with server-side validation, rate limits, and real-time toast alerts.
- **Verified CV Download**: Direct access to the authentic resume via `/MD_Shahriar_Ratul_CV.pdf`.

---

## 📁 Project Structure

```
portfolio/
├── public/                         # Static assets (CV PDF, images, favicon)
│   └── MD_Shahriar_Ratul_CV.pdf    # Verified 110 KB CV
├── scripts/
│   └── seed.mjs                    # Idempotent database initialization script
├── src/
│   ├── app/
│   │   ├── (auth)/
│   │   │   └── login/page.tsx      # Secure Admin Login page
│   │   ├── (dashboard)/admin/      # Admin Console Modules
│   │   │   ├── layout.tsx          # Admin layout with responsive sidebar
│   │   │   ├── page.tsx            # Overview analytics & metrics
│   │   │   ├── projects/           # Projects CRUD
│   │   │   ├── skills/             # Skills CRUD
│   │   │   ├── services/           # Services CRUD
│   │   │   ├── ai-journey/         # AI Journey CRUD
│   │   │   ├── experience/         # Experience CRUD
│   │   │   ├── education/          # Education CRUD
│   │   │   ├── testimonials/       # Testimonials CRUD
│   │   │   ├── messages/           # Client Messages reader
│   │   │   ├── about/              # About narrative manager
│   │   │   └── settings/           # Website Settings & SEO toggles
│   │   ├── api/                    # Server-side REST API Routes
│   │   │   ├── auth/               # Login, Logout, Session verification
│   │   │   ├── projects/           # Projects API
│   │   │   ├── skills/             # Skills API
│   │   │   ├── messages/           # Contact form ingestion API
│   │   │   ├── upload/             # Cloudinary upload endpoint
│   │   │   └── settings/           # Website settings API
│   │   ├── globals.css             # Design tokens & fluid typography utilities
│   │   ├── layout.tsx              # Root HTML wrapper with Sonner Toaster
│   │   └── page.tsx                # Public Portfolio Home (Server Component)
│   ├── components/
│   │   ├── admin/                  # Admin dashboard components
│   │   ├── portfolio/              # Public portfolio section components
│   │   │   ├── Navbar.tsx          # Symmetrical floating pill nav
│   │   │   ├── HeroSection.tsx     # Hero with typewriter and code mockup
│   │   │   ├── AboutSection.tsx    # Professional narrative & 4 stat cards
│   │   │   ├── SkillsSection.tsx   # Balanced MERN & Shopify matrix
│   │   │   ├── ProjectsSection.tsx # 3-column grid & screenshot scroll
│   │   │   ├── ServicesSection.tsx # Commercial deliverables
│   │   │   ├── AIJourneySection.tsx# AI milestones
│   │   │   ├── ExperienceEducationSection.tsx
│   │   │   ├── TestimonialsSection.tsx
│   │   │   ├── ContactSection.tsx  # Validated inquiry form
│   │   │   ├── Footer.tsx          # Minimal clean footer
│   │   │   └── CustomCursor.tsx    # Spring-based desktop cursor follower
│   │   └── shared/
│   │       └── Icons.tsx           # Scalable SVG brand icons
│   ├── lib/
│   │   ├── mongodb.ts              # Cached Mongoose connection helper
│   │   ├── auth.ts                 # JWT signing and verification
│   │   └── utils.ts                # Tailwind class merging (cn)
│   ├── models/                     # Mongoose Schema Definitions
│   │   ├── Admin.ts
│   │   ├── WebsiteSettings.ts
│   │   ├── Project.ts
│   │   ├── Skill.ts
│   │   ├── Experience.ts
│   │   ├── Education.ts
│   │   ├── Service.ts
│   │   ├── AIJourney.ts
│   │   ├── Testimonial.ts
│   │   └── ContactMessage.ts
│   ├── proxy.ts                    # Edge session protection middleware
│   └── types/                      # Central TypeScript interfaces
├── .env.example                    # Environment template with placeholders
├── package.json
├── tsconfig.json
└── README.md
```

---

## 💻 Installation & Setup

Follow these steps to run the portfolio locally on Windows, macOS, or Linux.

### 1. Clone the Repository
```bash
git clone https://github.com/Ratul01921/portfolio.git
cd portfolio
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Create your local environment file:

**Windows (PowerShell):**
```powershell
Copy-Item .env.example .env.local
```

**macOS / Linux:**
```bash
cp .env.example .env.local
```

Open `.env.local` in your editor and provide your values (see [Environment Variables](#-environment-variables)).

### 4. Seed the Database
Initialize the database with the single admin account, projects, skills, services, and career data:
```bash
npm run seed
```

### 5. Start the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the public portfolio.  
Access the Admin Login at [http://localhost:3000/login](http://localhost:3000/login).

### 6. Build for Production
To verify production readiness:
```bash
npm run build
npm start
```

---

## 🔐 Environment Variables

Create `.env.local` using the template below. **Never commit real credentials to Git.**

```env
# ==========================================
# MongoDB Database
# ==========================================
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/portfolio?retryWrites=true&w=majority

# ==========================================
# Authentication & Security
# ==========================================
JWT_SECRET=your_32_character_minimum_random_secret_string
SESSION_COOKIE_NAME=ratul_admin_session

# ==========================================
# Single Admin Credentials (for seed script)
# ==========================================
ADMIN_EMAIL=shahriarratul84@gmail.com
ADMIN_PASSWORD=YourStrongMasterPasswordHere

# ==========================================
# Site Configuration
# ==========================================
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# ==========================================
# Cloudinary Media Storage (Optional)
# ==========================================
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

---

## 🛡️ Admin Dashboard Architecture

The single-admin console is located at `/admin`:

- **Authentication Guard**: Protected by `src/proxy.ts` (Next.js Edge middleware). Requests lacking a signed, valid `jose` JWT cookie are redirected to `/login`.
- **Database Synchronization**: Updates made in the admin panel immediately reflect on the public website via dynamic revalidation and database queries.
- **Image Upload Integration**: Image uploads are handled server-side through `/api/upload` with Cloudinary, ensuring the API Secret is never exposed to client browsers.
- **Safe Isolation**: Public visitors have zero access to administrative links, and all admin endpoints enforce strict authentication checks.

---

## 🚀 Deployment Guide

### Deploying on Vercel

1. **Push to GitHub**: Ensure your code is pushed to your GitHub repository.
2. **Import Project into Vercel**: Connect your GitHub repository to [Vercel](https://vercel.com/).
3. **Configure Environment Variables**:
   - Add `MONGODB_URI`, `JWT_SECRET`, `SESSION_COOKIE_NAME`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD`.
   - Add `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET` if using image uploads.
   - Set `NEXT_PUBLIC_SITE_URL` to your production domain (e.g. `https://your-portfolio.vercel.app`).
4. **Build & Output Settings**:
   - Framework Preset: `Next.js`
   - Build Command: `npm run build`
   - Install Command: `npm install`
5. **Deploy**: Click **Deploy**. Vercel will build and launch your application with global edge caching.

### MongoDB Atlas Whitelist
Ensure your MongoDB Atlas cluster has network access configured to allow connections from Vercel (`0.0.0.0/0` with secure user authentication).

---

## 👨‍💻 Author & Professional Identity

**MD. Shahriar Ratul**  
*Shopify & MERN Stack Developer*  
📍 Dhaka, Bangladesh  

- **Email**: [shahriarratul84@gmail.com](mailto:shahriarratul84@gmail.com)  
- **GitHub**: [github.com/Ratul01921](https://github.com/Ratul01921)  
- **LinkedIn**: [linkedin.com/in/shahriarratul](https://bd.linkedin.com/in/shahriarratul)  
- **Verified CV**: Available directly on the site via `/MD_Shahriar_Ratul_CV.pdf`

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
