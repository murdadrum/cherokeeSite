# CLAUDE.md — Cherokee Nation Website Rebuild

> Project context for AI-assisted development. Keep this file at the repo root.
> Reference: https://docs.claude.com/en/docs/claude-code/overview

---

## Project Overview

**Goal:** Rebuild cherokee.org with a modern Next.js frontend and Monday.com as the headless CMS backend.

**Live site for reference:** https://www.cherokee.org/

**Primary users:**
- Cherokee Nation citizens seeking services, news, and government information
- Staff content editors who manage news, events, and alerts via Monday.com
- Visitors learning about Cherokee culture and history

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript (strict mode) |
| Styling | Tailwind CSS v4 |
| Animation | Framer Motion |
| CMS / Backend | Monday.com API (GraphQL v2) |
| Deployment | Vercel (Edge Runtime where applicable) |
| Caching | Redis (Upstash) + Next.js ISR |
| Testing (E2E) | Playwright |
| Testing (Unit) | Jest + React Testing Library |
| Accessibility | axe-core / @axe-core/playwright |
| CI | GitHub Actions |
| Performance CI | Lighthouse CI |

---

## Project Structure

```
cherokee-nation-web/
├── app/                        # Next.js App Router
│   ├── (site)/                 # Public-facing routes
│   │   ├── page.tsx            # Homepage
│   │   ├── services/           # All 22 services, organized by category
│   │   ├── government/         # Executive, Judicial, Legislative branches
│   │   ├── culture/            # Language, history, arts
│   │   ├── news/               # News feed & article pages
│   │   ├── events/             # Events calendar
│   │   └── visit/              # Tourism, heritage center, gift shop
│   └── api/                    # Route handlers
│       ├── webhooks/monday/    # Monday.com webhook receiver → ISR revalidation
│       └── revalidate/         # On-demand revalidation endpoint
├── components/
│   ├── ui/                     # Base design system components (Button, Card, Badge…)
│   ├── layout/                 # Nav, Footer, Hero, QuickLinks
│   ├── news/                   # NewsCard, NewsFeed, NewsGrid
│   ├── events/                 # EventCard, EventCalendar, EventBanner
│   └── services/               # ServiceGrid, ServiceTile, ServiceSearch
├── lib/
│   ├── monday/
│   │   ├── client.ts           # Monday.com GraphQL client (authenticated)
│   │   ├── queries.ts          # All GQL queries (news, events, alerts)
│   │   ├── types.ts            # Monday board/item TypeScript types
│   │   └── transform.ts        # Raw Monday items → typed site models
│   ├── cache.ts                # Redis helpers + Next.js cache tags
│   └── utils.ts                # Shared utilities
├── content/                    # Static MDX content (history, culture pages)
├── public/
│   └── fonts/                  # Self-hosted fonts
├── tests/
│   ├── e2e/                    # Playwright specs
│   └── unit/                   # Jest specs
├── .github/workflows/
│   ├── ci.yml                  # Lint, type-check, unit tests, build
│   └── e2e.yml                 # Playwright on pull requests
└── CLAUDE.md                   # ← You are here
```

---

## Monday.com Board Schema

The Monday.com API is the sole CMS. All content on the homepage and news/events pages is fetched from these boards.

### Board: News & Announcements

| Column ID | Type | Purpose |
|---|---|---|
| `name` | Text | Story headline |
| `category` | Dropdown | Education / Culture / Government / Health / Infrastructure |
| `publish_date` | Date | When to surface on site |
| `image_url` | Text | Hosted image URL for thumbnail |
| `body` | Long Text | Article body (supports Markdown) |
| `excerpt` | Text | Short teaser shown in feed (≤160 chars) |
| `status` | Status | Draft → Review → Published → Archived |
| `featured` | Checkbox | If checked, surfaces in hero carousel |

### Board: Events

| Column ID | Type | Purpose |
|---|---|---|
| `name` | Text | Event title |
| `event_date` | Date | Date and time |
| `location` | Text | Location name or "Online" |
| `rsvp_url` | Text | External RSVP link (optional) |
| `category` | Dropdown | Cultural / Government / Health / Community |
| `featured` | Checkbox | Promotes to homepage sidebar |
| `status` | Status | Draft / Published / Past |

### Board: Alerts & Notices

| Column ID | Type | Purpose |
|---|---|---|
| `name` | Text | Alert headline |
| `message` | Long Text | Full alert message |
| `priority` | Dropdown | Info / Warning / Emergency |
| `expires_at` | Date | Auto-hides after this date |
| `status` | Status | Active / Dismissed |

> **Emergency** priority alerts render a site-wide banner above the nav. **Warning** renders inline. **Info** renders in a sidebar block.

---

## Monday.com API Patterns

```typescript
// lib/monday/client.ts
import { GraphQLClient } from 'graphql-request';

export const mondayClient = new GraphQLClient(
  'https://api.monday.com/v2',
  {
    headers: {
      Authorization: process.env.MONDAY_API_TOKEN!,
      'Content-Type': 'application/json',
      'API-Version': '2024-10',
    },
  }
);
```

```typescript
// lib/monday/queries.ts — example: fetch published news
export const GET_NEWS_ITEMS = gql`
  query GetNewsItems($boardId: ID!, $limit: Int!) {
    boards(ids: [$boardId]) {
      items_page(limit: $limit) {
        items {
          id
          name
          column_values(ids: ["category","publish_date","image_url","excerpt","status","featured"]) {
            id
            text
            value
          }
        }
      }
    }
  }
`;
```

Always transform raw Monday items through `lib/monday/transform.ts` before passing to components — never pass raw API responses to the UI layer.

### Webhook → ISR Revalidation Flow

```
Monday item updated
  → Monday fires webhook → POST /api/webhooks/monday
  → Handler validates HMAC signature
  → Extracts board ID + item ID
  → Calls next/cache revalidateTag() for relevant cache tags
  → Next.js ISR rebuilds affected pages within seconds
```

Cache tags to use: `news`, `events`, `alerts`, `homepage`.

---

## Design System

### Color Palette

```css
/* Cherokee Nation brand tokens */
--cn-forest:      #1a3a2a;   /* Primary — deep forest green */
--cn-forest-mid:  #2d5a3d;   /* Hover states */
--cn-forest-light:#e8f0eb;   /* Light surface */
--cn-gold:        #c9a84c;   /* Accent — Cherokee gold */
--cn-gold-dark:   #8a6d20;   /* Gold text on light bg */
--cn-gold-light:  #f5edd6;   /* Gold tinted surface */
--cn-earth:       #5c3d1e;   /* Warm brown for culture sections */
--cn-sky:         #3b7cb8;   /* Info / links */
--cn-white:       #fafaf8;   /* Off-white base */
--cn-ink:         #1a1a18;   /* Body text */
```

### Typography

- Display / headings: `Playfair Display` (serif — cultural weight)
- Body / UI: `DM Sans` (clean, accessible, modern)
- Cherokee syllabary: `Noto Sans Cherokee` (always self-hosted, never CDN-only)

### Key Components

- `<CherokeeText>` — wraps syllabary text with correct font, RTL-safe, screen-reader labeled
- `<ServiceGrid>` — renders all services filtered by category prop
- `<NewsFeed>` — fetches from Monday, renders paginated news cards
- `<AlertBanner>` — reads active alerts; conditionally renders above nav
- `<QuickLinks>` — top-task shortcuts (Register, Health, Gadugi Portal, Employment)
- `<LanguageToggle>` — switches between English and Cherokee syllabary display names

---

## QA Conventions (important — this is a QA-first project)

### Testing philosophy

- Every new component gets a unit test
- Every page route gets at least one Playwright E2E spec
- Accessibility is tested automatically in CI — no merging with axe violations
- Lighthouse performance budget: LCP < 2.5s, CLS < 0.1, TBT < 200ms

### Playwright test structure

```
tests/e2e/
├── homepage.spec.ts        # Hero, quick links, news feed, events sidebar
├── services.spec.ts        # Service grid navigation, search
├── news.spec.ts            # Feed pagination, article page
├── government.spec.ts      # Branch pages, leadership
├── culture.spec.ts         # Language toggle, history pages
├── accessibility.spec.ts   # axe-core audit on every major route
└── monday-webhook.spec.ts  # API route unit-level tests (mock Monday)
```

### Accessibility requirements

- WCAG 2.1 AA minimum — AAA for text contrast where feasible
- Cherokee syllabary must have `lang="chr"` attribute
- All images require meaningful `alt` text — no `alt="image"` or empty alt on informational images
- Keyboard navigation must work for all interactive elements
- Focus trap required in mobile nav drawer

### Environment variables

```bash
# .env.local (never commit)
MONDAY_API_TOKEN=           # Monday.com API token (v2)
MONDAY_NEWS_BOARD_ID=       # Board ID for News & Announcements
MONDAY_EVENTS_BOARD_ID=     # Board ID for Events
MONDAY_ALERTS_BOARD_ID=     # Board ID for Alerts & Notices
MONDAY_WEBHOOK_SECRET=      # HMAC secret for webhook validation
UPSTASH_REDIS_REST_URL=     # Redis cache
UPSTASH_REDIS_REST_TOKEN=
NEXT_PUBLIC_SITE_URL=       # https://www.cherokee.org (prod) or localhost
```

---

## Content Rules

- Cherokee syllabary (ᎠᏂᎩᏚᏩᎩ) appears on every page in the nav and footer — never remove it
- "Osiyo" (ᎣᏏᏲ) is the Cherokee greeting — used in hero/welcome contexts only, not scattered
- The phrase "next seven generations" is central to the Nation's mission — use it in mission-related copy
- Services copy should be plain language, written for a reading level of Grade 8 or below
- News articles from Monday.com are published by Cherokee Nation Communications — never editorialize
- Do not use "Indian" in new UI copy; use "Cherokee Nation citizen" or "tribal citizen"

---

## Monday.com Staff Workflow (for context)

Staff members are not developers. They manage all content via Monday.com boards:

1. Writer creates a new item in the News board, fills columns, sets Status = `Draft`
2. Editor reviews, sets Status = `Review`, then `Published`
3. Webhook fires, ISR revalidates, page updates live within ~10 seconds
4. No deployments needed for content changes — ever

This is the core value proposition of the Monday.com integration. Keep it frictionless.

---

## Useful References

| Resource | URL |
|---|---|
| Monday.com GraphQL API docs | https://developer.monday.com/api-reference/docs |
| Monday.com webhooks | https://developer.monday.com/apps/docs/webhooks |
| Next.js ISR / revalidateTag | https://nextjs.org/docs/app/api-reference/functions/revalidateTag |
| Noto Sans Cherokee | https://fonts.google.com/noto/specimen/Noto+Sans+Cherokee |
| Cherokee Nation official site | https://www.cherokee.org |
| WCAG 2.1 reference | https://www.w3.org/TR/WCAG21/ |
| Playwright docs | https://playwright.dev/docs/intro |
| axe-core Playwright | https://github.com/dequelabs/axe-core-npm/tree/develop/packages/playwright |
