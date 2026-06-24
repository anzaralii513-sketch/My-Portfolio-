# Anzar Ali — Portfolio

Personal portfolio and blog for **Anzar Ali** — AI Engineer & Full Stack Developer.

Built with Next.js 16, TypeScript, Tailwind CSS v4, shadcn/ui, Framer Motion, and React Three Fiber.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack) |
| Language | TypeScript (strict, no `any`) |
| Styling | Tailwind CSS v4 (CSS-first config) |
| UI | shadcn/ui base-nova (`@base-ui/react`) |
| Animation | Framer Motion v12 |
| 3D | React Three Fiber + drei |
| Email | Resend (Route Handler — API key never client-side) |
| Toast | Sonner |
| Blog | next-mdx-remote v6 (RSC) |
| Analytics | Vercel Analytics + Speed Insights |
| Fonts | Geist Sans, Geist Mono, Space Grotesk |

---

## Prerequisites

- **Node.js** 20 or later
- **npm** 10+ (comes with Node 20)
- A [Resend](https://resend.com) account for the contact form

---

## Local Development

### 1. Clone and install

```bash
git clone https://github.com/YOUR_USERNAME/portfolio.git
cd portfolio
npm install
```

### 2. Configure environment variables

Create a `.env.local` file in the project root:

```bash
# Resend — server-side only, never exposed to the browser
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxxxxxxxxxx

# Where contact form emails are delivered
CONTACT_TO_EMAIL=you@example.com

# Full production URL — used for sitemap, OG images, canonical URLs
NEXT_PUBLIC_SITE_URL=https://anzarali.dev
```

| Variable | Description | Required |
|---|---|---|
| `RESEND_API_KEY` | Resend API key — used server-side only | Yes |
| `CONTACT_TO_EMAIL` | Where contact form submissions are sent | Yes |
| `NEXT_PUBLIC_SITE_URL` | Full production URL | Recommended |

> **Security:** `RESEND_API_KEY` is only ever read in `src/app/api/contact/route.ts` (a server Route Handler). It is never sent to the client bundle.

### 3. Start the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Writing Blog Posts

Add `.mdx` files to `src/content/blog/`. Required frontmatter:

```mdx
---
title: "Your Post Title"
date: "2026-01-15"
excerpt: "One-sentence summary shown in the post card and social OG image."
tags: ["Next.js", "TypeScript"]
---

Your post body in Markdown / MDX here.
```

The filename becomes the URL slug: `my-post.mdx` → `/blog/my-post`.
Reading time is calculated automatically at ~200 wpm.

---

## Personalising Content

Replace placeholder values before deploying:

| File | What to update |
|---|---|
| `src/data/site.ts` | GitHub URL, LinkedIn URL, WhatsApp number |
| `src/data/education.ts` | Real institution name, degree, dates |
| `src/data/certifications.ts` | Real certifications and credential URLs |
| `src/data/projects.ts` | Real GitHub + live URLs |
| `src/app/layout.tsx` | Twitter handle in the `twitter.creator` metadata field |
| `public/resume.pdf` | Your actual CV — powers the Download CV button |
| `public/og-image.png` | Fallback OG image (1200×630 px) |

---

## Production Build

```bash
npm run build   # TypeScript check + Next.js build
npm start       # Preview the production output locally
```

The build fails on any TypeScript or lint error.

---

## Deploying to Vercel

1. Push to GitHub.
2. Import the repo in the [Vercel dashboard](https://vercel.com/dashboard).
3. Add environment variables under **Settings → Environment Variables**:
   - `RESEND_API_KEY`
   - `CONTACT_TO_EMAIL`
   - `NEXT_PUBLIC_SITE_URL`
4. Deploy — Vercel Analytics and Speed Insights activate automatically.

---

## Project Structure

```
src/
├── app/
│   ├── api/contact/route.ts       # Resend email handler (server-only)
│   ├── blog/
│   │   ├── [slug]/
│   │   │   ├── opengraph-image.tsx  # Dynamic per-post OG image
│   │   │   └── page.tsx             # MDX post page
│   │   └── page.tsx                 # Blog index
│   ├── projects/page.tsx
│   ├── resume/page.tsx
│   ├── layout.tsx                 # Root layout + JSON-LD Person schema
│   ├── opengraph-image.tsx        # Default OG image
│   ├── sitemap.ts
│   └── robots.ts
├── components/
│   ├── hero/                      # R3F 3D scene + CSS particle fallback
│   ├── about/
│   ├── skills/
│   ├── experience/
│   ├── projects/
│   ├── contact/                   # react-hook-form + Zod + Resend
│   ├── blog/                      # Styled MDX component map
│   ├── navbar/
│   ├── footer/
│   └── ui/                        # shadcn + ScrollProgress + CursorGlow + LoadingScreen
├── content/blog/                  # .mdx source files
├── data/                          # Static data (site, projects, skills, etc.)
├── lib/
│   ├── blog.ts                    # MDX frontmatter + reading time utilities
│   └── utils.ts
└── types/index.ts
```
