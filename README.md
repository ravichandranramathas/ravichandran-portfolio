# Ravichandran R — Portfolio

React + TypeScript + Tailwind, built as a single-page portfolio.

## Run locally

```bash
npm install
npm run dev
```

Open the printed local URL (usually http://localhost:5173).

## Build

```bash
npm run build
npm run preview   # sanity-check the production build locally
```

## Deploy to Vercel

**Option A — via GitHub (recommended)**
1. Push this folder to a new GitHub repo.
2. Go to vercel.com → **Add New Project** → import that repo.
3. Vercel auto-detects Vite. Framework preset: "Vite". Build command: `npm run build`. Output directory: `dist`. Leave defaults and click **Deploy**.
4. Every future push to `main` auto-redeploys.

**Option B — Vercel CLI, no GitHub needed**
```bash
npm i -g vercel
vercel        # first deploy, follow prompts
vercel --prod # promote to production URL
```

## Before you deploy

Everything's filled in — resume, email, LinkedIn, GitHub, X, WhatsApp, and profile photo are all already in place. Nothing left to fill before deploying.

## Where things live

- `src/content.ts` — every piece of text and data on the site (experience, tech stack, certifications, etc). Edit this file for content changes; you shouldn't need to touch component code.
- `src/components/` — one file per section.
- `src/index.css` — color tokens for dark/light themes (`[data-theme='dark']` / `[data-theme='light']`).
- `tailwind.config.js` — font families and color mappings.

## What to extend first

- **Real content**: add the resume PDF.
- **Analytics**: add Vercel Analytics (`@vercel/analytics`) or Plausible to see who's viewing it — useful when sharing with recruiters.
- **Contact form**: currently a `mailto:` link. If you want an in-page form, add a small serverless function (`api/contact.ts` on Vercel) posting to an email service (Resend, SendGrid) instead of exposing your inbox directly.
- **Project detail depth**: each project card's "View details" currently shows 2 bullet points from `content.ts`. Extend the `details` array per project if you want more, without touching layout code.
- **Case study pages**: if you later want deeper write-ups for 1–2 flagship projects, add React Router and a `/projects/:slug` route rather than expanding the cards — keeps the main page fast to scan per the "30-60 second read" goal.
- **Light mode polish**: the toggle works, but only the dark theme has been visually tuned in depth — give the light tokens in `index.css` a pass if you expect recruiters to use light mode.
