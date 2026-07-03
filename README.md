# THEERRV — Corporate Website (React + Vite + TypeScript)

A production-grade Single Page Application rebuilt from scratch with a modern,
feature-first React architecture. The UI mirrors the reference design while the
implementation follows SOLID / DRY / KISS principles and is built to scale
(auth, dashboard, CMS, blog, dark mode, i18n, REST APIs) without restructuring.

> **Status:** ✅ Complete — all pages implemented, 0 TypeScript errors, 0 ESLint
> warnings, clean production build.

---

## Tech stack

| Concern      | Choice                                        |
| ------------ | --------------------------------------------- |
| Framework    | React 18                                      |
| Language     | TypeScript (strict)                           |
| Build tool   | Vite 5                                         |
| Routing      | React Router DOM 6 (lazy + code splitting)    |
| Styling      | Tailwind CSS 3 (via npm, **not** CDN)         |
| Animation    | Framer Motion 11 (reduced-motion aware)       |
| Icons        | lucide-react                                  |
| Forms        | React Hook Form + Zod                         |
| SEO          | react-helmet-async                            |
| Quality      | ESLint + Prettier                             |

---

## Getting started

```bash
npm install          # install dependencies
npm run dev          # dev server → http://localhost:5173

npm run typecheck    # tsc --noEmit
npm run lint         # ESLint (zero-warning gate)
npm run format       # Prettier write
npm run build        # type-check + production build → dist/
npm run preview      # serve the production build
```

Copy `.env.example` → `.env` before wiring the backend:

```bash
cp .env.example .env
```

---

## Project structure

```
src/
  app/                       # Composition root
    main.tsx                 #   React entry
    App.tsx                  #   Providers + Router
    providers.tsx            #   ErrorBoundary > Helmet > MotionConfig > Router
    router.tsx               #   Lazy routes under one Layout + 404
  assets/                    # images / icons / logos / fonts
  components/
    common/                  # Design system (barrel: @/components/common)
      Button, Card, Badge, Container, SectionTitle, Section, FeatureCard,
      PageHero, CTASection, Loader, Reveal, PageTransition, ScrollToTop,
      ErrorBoundary, Seo
    layout/                  # App shell (barrel: @/components/layout)
      Layout, Navbar, MobileDrawer, Footer, Logo, AnimatedOutlet
    ui/                      # Form/atoms (barrel: @/components/ui)
      Input, TextArea, Select, Spinner
  features/                  # Feature-first pages
    home/       (HomePage + 7 sections)
    services/   (ServicesPage + ServiceFeatureRow)
    about/      (AboutPage + Timeline)
    portfolio/  (PortfolioPage + ProjectCard)
    careers/    (CareersPage + JobCard)
    contact/    (ContactPage + ContactForm + ContactInfo + contactSchema)
    not-found/  (NotFoundPage)
  hooks/                     # useMediaQuery, useScrollLock
  services/                  # http (fetch wrapper), contactService
  constants/                 # routes, navigation, site, motion
  types/                     # shared TS contracts + ProjectStatus enum
  data/                      # page content (CMS/API-ready): home, services,
                             #   about, portfolio, careers, contact
  utils/                     # cn (className merge)
  styles/                    # global stylesheet (Tailwind layers)
```

### Architectural conventions

- **Single source of truth** — routes, navigation, brand facts, and all page
  content live in `constants/` and `data/`, consumed everywhere (change once).
- **One Layout** — Navbar + Footer render once; pages arrive through an
  animated `<Outlet>` (`AnimatedOutlet`). No duplicated shells.
- **Code splitting** — every page is `React.lazy()`-loaded, so visitors
  download only the page they open (verified in the build output).
- **Feature-first** — each page owns its sections/components/schema locally;
  shared primitives are promoted to `components/common`.
- **Design tokens** — colors/typography live in `tailwind.config.js`; no raw
  hex in components.
- **Content is data** — `src/data/*` matches likely CMS/API shapes, so pages
  can be fed from a backend with zero component changes.

### Built to extend

`AppProviders` is the single seam for global concerns. Each future capability
slots in without touching features:

- **Dark mode** — `darkMode: 'class'` already enabled in Tailwind.
- **i18n / React Query / Auth / Analytics** — add a provider in `providers.tsx`.
- **REST APIs** — `services/http.ts` centralises `fetch`; `contactService`
  shows the swap-in pattern (mock → real endpoint via `VITE_*` env vars).
- **CMS / Blog** — replace `data/*` exports with fetches.

---

## Quality gates (all passing)

| Gate            | Result                                              |
| --------------- | --------------------------------------------------- |
| `npm run typecheck` | 0 errors                                        |
| `npm run lint`      | 0 warnings (zero-warning policy)                |
| `npm run build`     | success; per-route chunks + tree-shaken icons   |

## Accessibility

Semantic landmarks, skip-to-content link, labelled form controls with
`aria-invalid`/`aria-describedby`, `aria-current` nav highlighting, keyboard-
operable drawer (Esc + focus ring), decorative visuals `aria-hidden`, and full
reduced-motion support (CSS + `MotionConfig reducedMotion="user"`).

## SEO

Per-page `<Seo>` (title, description, canonical, OpenGraph, Twitter cards) via
react-helmet-async, static fallback tags in `index.html`, semantic single-`h1`
per page, and `public/robots.txt`.
