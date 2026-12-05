# Career Command

A portfolio-grade job-search operating system built with Next.js App Router, TypeScript, PostgreSQL, Drizzle ORM, Tailwind CSS, and Vitest.

## Highlights

- Job pipeline with saved, applied, screening, interview, offer, rejected, and withdrawn states.
- Quick-capture workflow, search, upcoming-interview view, focused tasks, and source-aware pipeline cards.
- Resume-to-description signal analysis with deterministic, privacy-friendly keyword matching.
- Versioned documents and persisted tailoring analyses in the relational schema.
- Typed Zod input validation, user-scoped API routes, soft deletion, and unit-tested business logic.

## Run locally

```bash
cp .env.example .env.local
npm install
npm run dev
```

The dashboard starts with safe presentation data so the UI can be reviewed without a database. Set `DATABASE_URL`, run `npm exec drizzle-kit generate`, apply the resulting migration, and supply an authenticated user's id through `x-user-id` to use the data-mutation routes. In a production deployment, replace that header with a session lookup in the route layer.

## GitHub Pages demo

The included Pages workflow deploys the static portfolio demo automatically. GitHub Pages cannot execute Next.js API routes or connect to PostgreSQL, so the published demo uses presentation data and browser-side tailoring analysis. The full database schema and server routes remain in this repository for deployment to a Node/PostgreSQL host.

## Verification

```bash
npm run test
npm run build
```

## Architecture

```text
app/                         Next.js routes and API boundary
  api/applications/          Validated, user-scoped CRUD endpoints
  api/tailor/                Resume-analysis endpoint
components/                  Client-side interactive dashboard
db/                          Drizzle client and normalized PostgreSQL schema
lib/                         Pure domain logic, validation, analytics, demo data
```

`app/page.tsx` remains intentionally thin: it composes the dashboard. The dashboard owns only ephemeral interaction state; database access is isolated in API routes. Routes validate external input with Zod before touching Drizzle. Pure analysis and funnel functions live in `lib/`, making their behavior easy to test without a server or a database.

### Data model

`users → companies → applications` is the core ownership chain. Applications own `interviews` and `tailoring_runs`; `documents` are user-owned and may be attached to an application. Cascading deletes protect referential integrity, while `applications.archived` provides recoverable deletion. Enums make workflow state explicit and prevent invalid status values at the database layer.
