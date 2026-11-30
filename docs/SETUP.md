# Setup

Local setup for the Railway Express Ticket Booking monorepo. No database, authentication, or business features are connected yet.

## Prerequisites

- Node.js 22+ (uses built-in `--env-file-if-exists`)
- npm 10+

## Install

```bash
npm install
```

Installs all workspaces from the repository root.

## Environment

Copy the examples; never commit real `.env` files.

```bash
# Frontend (loaded automatically by Next.js)
cp apps/client/.env.example apps/client/.env.local

# Backend (loaded by the dev/start scripts)
cp apps/server/.env.example apps/server/.env
```

Placeholder variables:

| File | Variable | Purpose |
|---|---|---|
| `apps/client/.env.example` | `NEXT_PUBLIC_API_URL` | Browser-visible API base URL. |
| `apps/server/.env.example` | `PORT` | Express port (default `4000`). |
| `apps/server/.env.example` | `NODE_ENV` | Runtime mode. |

Git ignores `.env` and `.env.*`; only `*.env.example` files are tracked.

## Run

```bash
npm run dev:client   # http://localhost:3000
npm run dev:server   # http://localhost:4000
```

Health check: `GET http://localhost:4000/health`.

## Verify

```bash
npm run typecheck
npm run build
```

## Structure

```
apps/client   Next.js 16, TypeScript, Tailwind CSS v4, shadcn/ui
apps/server   Express 5, TypeScript (ESM)
docs/         Blueprint, backend design, epics
```

## Notes

- MongoDB Atlas is not connected.
- Implement features only from approved Epics in `docs/epics/EPIC_INDEX.md`.
- Open decisions live in `docs/06-risks-and-open-questions.md`.
