# Portfolio Redesign Changelog — "Indigo SaaS"

All changes made across the 6-phase premium redesign. No content was changed — only visual presentation. Every existing feature (contact form via Resend, 3D hero with mobile/reduced-motion fallback, dark/light mode, MDX blog, SEO, Vercel Analytics) was preserved.

---

## Phase 1 — Design System Foundation

**`src/app/globals.css`**
- Migrated all OKLCH color tokens from hue 193 (teal) to hue 272 (indigo/violet)
- Added new design tokens: `--indigo`, `--violet`, `--violet-light`, `--glass-bg`, `--glass-border`, `--glow-primary`, `--glow-secondary`, `--grid-line`
- Bumped base radius from `0.625rem` to `0.75rem`
- Added keyframes: `gradient-shift`, `mesh-drift-1/2/3`, `fade-up`, `marquee`, `page-enter`
- Added utility classes: `.glass-card`, `.animated-gradient-text`, `.gradient-text`, `.bg-grid`, `.bg-grid-sm`, `.bg-noise`, `.mesh-blob-1/2/3`, `.glow-indigo`, `.glow-violet`, `.glow-sm`, `.radial-glow-tr`, `.radial-glow-bl`, `.focus-ring`
- Added `@theme inline` tokens for animations and extended color palette

**New components**
- `src/components/ui/GradientMesh.tsx` — ambient animated background blobs (server component, aria-hidden)
- `src/components/ui/Reveal.tsx` — `whileInView` fade-up wrapper with `useReducedMotion` fallback
- `src/components/ui/MagneticButton.tsx` — mouse-tracking magnetic pull, spring return, reduced-motion fallback
- `src/components/ui/AnimatedGradientText.tsx` — `variant="animated"` or `"static"` gradient text (server component)

**Updated components**
- `src/components/ui/CursorGlow.tsx` — merged duplicate `style` props; indigo glow color
- `src/components/ui/LoadingScreen.tsx` — background and ring/letter colors updated to indigo OKLCH values

---

## Phase 2 — Navbar + Hero

**`src/components/navbar/Navbar.tsx`**
- Scrolled header: `bg-background/90 backdrop-blur-xl border-primary/10` glass effect
- Logo: `animated-gradient-text` CSS class on "A"
- Active nav indicator: gradient `h-[2px] w-4` underline (indigo → violet)
- Download CV button: glow shadow
- Mobile menu: `backdrop-blur-xl`, active items `bg-primary/10`

**`src/components/hero/Hero.tsx`**
- Section: `bg-grid` class
- Layer stack: `GradientMesh` → fallback/3D → gradient veil → content
- Name: wrapped in `<AnimatedGradientText>`
- Status pill: `glass-card rounded-full` with `motion-safe:animate-ping` dot
- CTAs: both in `<MagneticButton>`, primary gets glow shadow
- Social icons: `hover:drop-shadow-[0_0_8px_var(--glow-primary)]`

**`src/components/hero/Scene3D.tsx`**
- `BRAND_TEAL` → `BRAND_VIOLET` (#8B5CF6), point light color updated
- Particle counts tuned (120+30 → 100+35)
- All `IntersectionObserver`, `frameloop`, `PerformanceMonitor`, `AdaptiveDpr` logic preserved

---

## Phase 3 — About + Skills

**New component**
- `src/components/ui/SkillMarquee.tsx` — infinite marquee with doubled list (seamless -50% loop), CSS `mask-image` edge fade, hover-pause via `onMouseEnter/Leave`, `useReducedMotion` fallback to static flex-wrap

**`src/components/about/About.tsx`** — rewritten as 4-card bento grid
- Bio card (`lg:col-span-2`): 3 BIO paragraphs, corner radial glow
- Code card (`lg:col-span-1 lg:row-span-2`): traffic lights, `anzar.ts` pseudo-code with all `INFO_ROWS`, green ping availability dot, hover glow
- Currently Building card: gradient background, Layers icon, data from `INFO_ROWS`
- Status card: `glass-card`, green ping dot, `gradient-text` "Available"
- All cards: `whileHover={{ y: -4 }}` lift, collapses with `useReducedMotion`

**`src/components/skills/Skills.tsx`** — rewritten
- Dual-row animated marquee: row 1 (Frontend+Backend, left, 32s), row 2 (DB+AI+Tools, right, 40s)
- Category cards: gradient icon containers, `hover:shadow-[0_4px_24px_var(--glow-primary)]`, `whileHover={{ y: -4 }}`
- Skill chips: `rounded-full` with indigo hover tint

---

## Phase 4 — Experience + Projects

**`src/components/experience/Experience.tsx`**
- Glow connector: two overlapping divs — structural `w-px` + blurred `w-[3px]` glow overlay (`filter: blur(2px)`)
- Dot markers: `motion.div` with `scale: 0 → 1` entrance, gradient core (`from-primary to-violet`), glow ring `shadow-[0_0_0_3px_var(--glow-primary)]`
- Year pills: gradient badge `from-primary/10 to-violet/10 border border-primary/20`
- Items: `whileHover={{ x: 4 }}` rightward nudge

**`src/components/projects/ProjectCard.tsx`**
- **Spotlight overlay** (21st.dev "Spotlight Card" pattern): `useRef` + `onMouseMove` tracks cursor, renders `radial-gradient(280px circle at x px y px, ...)` overlay, `transition-opacity duration-500`, `pointer-events-none aria-hidden z-10`. Skipped when `useReducedMotion()`.
- Border glow: `hover:shadow-[0_0_0_1px_oklch(...),0_8px_40px_var(--glow-primary)]`
- Gradient band: all 4 categories updated to indigo/violet palette; watermark initial scales on hover
- Tech chips: `rounded-full` with indigo hover tint
- GitHub button: indigo hover; Live Demo button: glow shadow
- Disabled states: `opacity-35`

**`src/components/projects/FeaturedProjects.tsx`**
- "View All Projects" button: indigo hover treatment + glow shadow

**`src/components/projects/ProjectsGrid.tsx`** — **untouched**
- Filter tabs, keyboard nav (Arrow/Home/End keys), search, `aria-live` count, `AnimatePresence`, empty state all preserved exactly

---

## Phase 5 — Contact + Footer + Resume + Blog

**`src/components/contact/Contact.tsx`**
- Form wrapped in `glass-card rounded-2xl p-6 sm:p-8`
- Section: `bg-background` + two `pointer-events-none` radial glow decorations
- Link items: gradient icon containers matching About/Skills style, two-line label layout
- Social buttons: glass square buttons with hover glow
- Inputs: `bg-background/60 dark:bg-background/40` for glass-inside-glass differentiation
- Submit button: `shadow-[0_0_16px_var(--glow-primary)]` glow
- All Zod schema, `zodResolver`, `useForm`, `onSubmit`, honeypot, Resend fetch, `toast`, `reset` — **untouched**

**`src/components/footer/Footer.tsx`**
- Top separator: gradient `div` (indigo → violet → transparent) replacing `border-t`
- Brand "A": `animated-gradient-text` (matches navbar)
- Social icons: glass square buttons with hover glow

**`src/app/resume/page.tsx`**
- Hero gradient: `from-primary/8 via-violet/[0.04]`
- Download CV: glow shadow
- Timeline: two-layer glow connector (structural + blur), gradient dots, gradient year pills
- Education cards: hover glow shadow
- Skills chips: `rounded-full` with hover tint
- Cert bullets: gradient small circle with glow
- Section headings: gradient icon containers + gradient separator line

**`src/app/blog/page.tsx`**
- Article cards: `hover:shadow-[0_4px_28px_var(--glow-primary)]`, corner radial glow on hover
- Tags: gradient badge `from-primary/10 to-violet/10 border border-primary/20`
- Meta icons: `text-primary/60` tint; "Read more" arrow micro-animation

**`src/app/blog/[slug]/page.tsx`**
- Back links: `group-hover:-translate-x-0.5` arrow slide
- Article header: gradient border-bottom
- Tags: matching gradient badge; meta icons tinted

---

## Phase 6 — Polish + Accessibility + 404

**`src/app/not-found.tsx`** — new file
- Large `gradient-text` watermark "404" at `clamp(120px, 28vw, 240px)`, `opacity-[0.08]`
- Content overlaid: gradient eyebrow "Error 404", h1, description
- Two CTAs: "Go Home" (primary + glow), "View Projects" (outline + indigo hover)
- Ambient radial glows matching the design system

**`src/components/ui/ScrollProgress.tsx`**
- Bar gradient: indigo → violet → violet-light (was flat `bg-primary`)
- `prefers-reduced-motion` check: returns `null` when preference is set
- `will-change-[width]` for GPU compositing

**`src/components/ui/CursorGlow.tsx`**
- Added `prefers-reduced-motion` check: glow disabled when user prefers reduced motion

**`src/components/ui/LoadingScreen.tsx`**
- Added `useReducedMotion()`: shorter timeout (200ms vs 750ms), no scale animation, no pulsing ring
- Pulsing ring: outer indigo (1.4s infinite pulse) + inner static violet ring for depth
- Letter "A": upgraded to gradient text via `WebkitBackgroundClip`
- Exit: subtle `y: -6` slide (skipped when reduced)

**`src/app/layout.tsx`**
- Added skip-to-content link: `sr-only`, becomes visible on keyboard focus with primary bg styling

**`src/app/globals.css`**
- Added `@keyframes page-enter` (opacity 0 → 1)
- Applied `page-enter 0.3s` to `main#main-content` in `@layer base`
- Added `main#main-content { animation: none !important }` inside `prefers-reduced-motion` block

**`src/components/shared/SectionHeading.tsx`**
- Eyebrow upgraded: `div` flex container with gradient accent bars (`h-[2px] w-5 rounded-full`)
- Center-aligned: symmetric bars on both sides of eyebrow text
- Left-aligned: single bar on the left

**`src/components/navbar/Navbar.tsx`**
- Added `aria-modal="true"` to mobile menu dialog

---

## Preserved Throughout All Phases

- Contact form: Zod validation, `zodResolver`, honeypot, Resend `POST /api/contact`, toast feedback
- 3D hero: `IntersectionObserver` offscreen pause, `PerformanceMonitor` adaptive quality, `AdaptiveDpr`, mobile/reduced-motion fallback to `HeroFallback`
- Dark/light mode: `next-themes` with `disableTransitionOnChange`, no flash
- MDX blog: `next-mdx-remote/rsc`, `generateStaticParams`, per-post OG metadata
- SEO: `sitemap.xml`, `robots.txt`, JSON-LD Person schema, OG images
- Vercel Analytics + SpeedInsights
- All `prefers-reduced-motion` guards in Framer Motion components (`useReducedMotion`)
- WCAG AA contrast ratios on all text/background combinations
- Keyboard navigation throughout (focus-visible rings, arrow-key filter tabs, skip-to-content)
