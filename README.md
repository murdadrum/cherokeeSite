# Cherokee Nation Website

The official website of the Cherokee Nation, rebuilt as a modern Next.js 16 application with Monday.com as the headless CMS backend.

> **Live reference:** [cherokee.org](https://www.cherokee.org)

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 16 (App Router) |
| Language | TypeScript (strict mode) |
| Styling | Tailwind CSS v4 |
| Animation | Framer Motion |
| CMS / Backend | Monday.com GraphQL API v2 |
| Deployment | Vercel |
| Caching | Redis (Upstash) + Next.js ISR |
| Testing (E2E) | Playwright + axe-core |
| Testing (Unit) | Jest + React Testing Library |
| CI | GitHub Actions |
| Performance CI | Lighthouse CI |

---

## Getting Started

### Prerequisites

- Node.js 22+
- npm 10+

### 1. Clone and install

```bash
git clone https://github.com/murdadrum/cherokeeSite.git
cd cherokeeSite
npm install
```

### 2. Configure environment variables

```bash
cp .env.example .env.local
```

Edit `.env.local` with your values (see [Environment Variables](#environment-variables) below).

For local development without Monday.com credentials, set `MONDAY_USE_MOCK=true` — all content will be served from realistic mock data.

### 3. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start dev server (Turbopack) |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript type check |
| `npm test` | Unit tests (Jest) |
| `npm run test:coverage` | Unit tests with coverage report |
| `npm run test:e2e` | Playwright E2E tests (requires running dev server) |

---

## Project Structure

```text
app/
  (site)/                 # All public-facing routes
    page.tsx              # Homepage
    news/                 # News feed + article pages
    events/               # Events calendar + detail pages
    services/             # All 22 services (filtered + searchable)
    government/           # Executive, Legislative, Judicial branches
    culture/              # Language, history, arts
    visit/                # Heritage Center, tourism
    employment/           # Jobs and careers
    layout.tsx            # Site shell (Nav, Footer, AlertBanner)
  api/
    webhooks/monday/      # Monday.com webhook → ISR revalidation
    revalidate/           # Manual cache-bust endpoint
components/
  ui/                     # Button, Card, Badge, SkipToContent
  layout/                 # Nav, Footer, Hero, QuickLinks
  news/                   # NewsCard, NewsFeed, NewsGrid
  events/                 # EventCard, EventBanner
  services/               # ServiceGrid, ServiceTile
  CherokeeText.tsx        # Syllabary wrapper (lang="chr")
  LanguageToggle.tsx      # English ↔ Cherokee display names
  AlertBanner.tsx         # Emergency / Warning / Info alerts
lib/
  monday/
    client.ts             # Monday.com GraphQL client + mock gate
    queries.ts            # GQL query strings
    types.ts              # TypeScript interfaces
    transform.ts          # Raw Monday items → typed site models
    mocks/                # Realistic mock data (news, events, alerts)
  cache.ts                # Upstash Redis helpers
  services.ts             # Static service definitions (22 services)
middleware.ts             # Security headers, method guards
tests/
  unit/                   # Jest specs
  e2e/                    # Playwright specs (including axe-core a11y)
.github/workflows/        # CI (lint + typecheck + unit tests + build)
```

---

## Monday.com CMS Integration

All dynamic content (news, events, alerts) is managed by staff in Monday.com boards. No deployments are needed for content changes.

### How it works

```text
Staff edits item in Monday.com
  → Monday fires webhook → POST /api/webhooks/monday
  → Handler validates HMAC-SHA256 signature
  → Calls revalidateTag() for the affected cache tag
  → Next.js ISR rebuilds affected pages within ~10 seconds
```

### Mock mode

During development (or CI), set `MONDAY_USE_MOCK=true` to serve content from `lib/monday/mocks/` instead of making real API calls. No Monday.com credentials required.

### Connecting real boards

1. Set `MONDAY_USE_MOCK=false` (or remove the variable)
2. Fill in real board IDs and API token in `.env.local`
3. Register a Monday.com webhook pointing to `https://your-domain.com/api/webhooks/monday`
4. Update any item in a Monday board — the challenge handshake completes registration automatically

If column IDs differ from the spec, only [`lib/monday/transform.ts`](lib/monday/transform.ts) needs updating.

---

## Environment Variables

Copy `.env.example` to `.env.local` and fill in your values.

| Variable | Description |
| --- | --- |
| `MONDAY_API_TOKEN` | Monday.com API token (v2) |
| `MONDAY_NEWS_BOARD_ID` | Board ID for News & Announcements |
| `MONDAY_EVENTS_BOARD_ID` | Board ID for Events |
| `MONDAY_ALERTS_BOARD_ID` | Board ID for Alerts & Notices |
| `MONDAY_WEBHOOK_SECRET` | HMAC secret for webhook validation |
| `MONDAY_USE_MOCK` | `true` to use mock data, `false` for live API |
| `REDIS_ENABLED` | `true` to enable Upstash Redis caching |
| `UPSTASH_REDIS_REST_URL` | Upstash Redis REST URL |
| `UPSTASH_REDIS_REST_TOKEN` | Upstash Redis REST token |
| `NEXT_PUBLIC_SITE_URL` | Full site URL (e.g. `https://www.cherokee.org`) |

---

## Design System

### Colors

| Token | Hex | Usage |
| --- | --- | --- |
| `cn-forest` | `#1a3a2a` | Primary — nav, buttons, headings |
| `cn-gold` | `#c9a84c` | Accent — Cherokee gold |
| `cn-earth` | `#5c3d1e` | Culture sections |
| `cn-sky` | `#3b7cb8` | Info, links |
| `cn-white` | `#fafaf8` | Off-white background |

### Typography

- **Display/Headings:** Playfair Display (serif)
- **Body/UI:** DM Sans (sans-serif)
- **Cherokee syllabary:** Noto Sans Cherokee — must be self-hosted in `public/fonts/`

### Cherokee Language Support

All syllabary text is wrapped in `<CherokeeText>` which adds `lang="chr"` and optional screen-reader labels:

```tsx
<CherokeeText srLabel="Cherokee Nation">ᎠᏂᎩᏚᏩᎩ</CherokeeText>
```

Download [Noto Sans Cherokee](https://fonts.google.com/noto/specimen/Noto+Sans+Cherokee) woff2 files and place them in `public/fonts/` before deploying.

---

## Testing

```bash
# Unit tests
npm test

# Unit tests with coverage
npm run test:coverage

# E2E tests (start dev server first)
npm run dev &
npm run test:e2e
```

E2E tests include full axe-core WCAG 2.1 AA accessibility audits on every major route. Zero violations is enforced in CI.

---

## Accessibility

- WCAG 2.1 AA minimum — AAA for text contrast where feasible
- Cherokee syllabary always has `lang="chr"` attribute
- All images have meaningful `alt` text
- Keyboard navigation works throughout, including mobile nav with focus trap
- `SkipToContent` is the first focusable element on every page
- axe-core audits run in CI on every pull request

---

## Deployment

The project is designed for [Vercel](https://vercel.com). Set all environment variables in the Vercel project settings (never commit secrets).

Key Vercel settings:

- Node.js runtime: 22.x
- Framework preset: Next.js
- Set `NEXT_PUBLIC_SITE_URL` to your production domain

---

## Contributing

Content changes are made through Monday.com — no code required. For code changes:

1. Branch from `main`
2. Make changes
3. Ensure `npm test`, `npm run typecheck`, and `npm run build` all pass
4. Open a pull request — CI runs lint, type check, unit tests, build, and Playwright E2E automatically

---

## Content Rules

- Cherokee syllabary (ᎠᏂᎩᏚᏩᎩ) appears on every page in the nav and footer — never remove it
- "Osiyo" (ᎣᏏᏲ) is the Cherokee greeting — used in hero/welcome and culture contexts only
- Services copy should be plain language, Grade 8 reading level or below
- Do not use "Indian" in UI copy — use "Cherokee Nation citizen" or "tribal citizen"
- News articles from Monday.com are published by Cherokee Nation Communications — never editorialize
