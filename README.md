# CareSync Client

Web frontend for **CareSync**, a healthcare booking platform where patients find verified specialists,
reserve consultation slots, pay securely, and manage prescriptions and receipts. This repository is the
client half of the project; the REST API lives in a separate `caresync-server` repository.

## Tech stack

- **Next.js 16** (App Router, React 19, TypeScript)
- **Tailwind CSS v4** + **shadcn/ui** components
- **SWR** for client-side data fetching, **Vercel AI SDK** (`@ai-sdk/react`) for the streaming AI assistant
- **jsPDF** for downloadable receipts

## How it talks to the server

The app holds no database credentials and never queries MongoDB. Every piece of data comes from the
CareSync API:

- **Browser calls** use relative `/api/...` URLs as usual. `next.config.mjs` rewrites `/api/:path*` to
  `${API_URL}/api/:path*`, so the session cookie stays first-party on the web origin.
- **Server components** use `serverApi()` from `lib/api-server.ts`, which calls the API with `API_URL`
  and forwards the visitor's cookies.
- **Route guards** (`lib/guards.ts`) call `GET /api/auth/me` to verify the session and role before
  rendering a dashboard section.

```
app/                       Pages (marketing, auth, patient/operator/admin dashboards, prescriptions)
components/                UI components (shadcn/ui primitives + CareSync feature components)
lib/
  api-server.ts            Server-side API client (serverApi, getServerSession)
  guards.ts                Server-side role guard for dashboard layouts
  types.ts                 Shared TypeScript types mirrored from the API contracts
  filters.ts, format.ts, receipt.ts, swr.ts, validation.ts, constants.ts
next.config.mjs            /api/* proxy rewrite + security headers
proxy.ts                   Edge redirect for visitors without a session cookie
```

## Getting started

1. Start the API (`caresync-server`) on `http://localhost:4000` and seed its database.
2. Then:

```bash
pnpm install
cp .env.example .env      # API_URL=http://localhost:4000
pnpm dev                  # http://localhost:3000
```

### Environment variables

| Variable               | Required | Purpose                                                            |
| ---------------------- | -------- | ------------------------------------------------------------------ |
| `API_URL`              | yes      | Base URL of the CareSync API server (used by the proxy + RSC)      |
| `NEXT_PUBLIC_API_URL`  | no       | Fallback for `API_URL`                                             |
| `NEXT_PUBLIC_SITE_URL` | no       | Public URL of this site for metadata / Open Graph                  |

### Demo accounts (from the server seed)

| Role    | Email                  | Password    |
| ------- | ---------------------- | ----------- |
| Admin   | admin@caresync.com     | Admin@1234  |
| Patient | patient@caresync.com   | Patient@123 |
| Doctor  | farhana@caresync.com   | Doctor@123  |

## Deploying

Deploy to Vercel (or any Next.js host) and set `API_URL` to the deployed API URL before building, because
the `/api/*` proxy destination is baked into the build from that variable.
