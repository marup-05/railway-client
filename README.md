# Railway Express Ticket Booking

Monorepo for the Railway Express Ticket Booking & Management System.

## Structure

```
apps/
  client/   Next.js + TypeScript + Tailwind CSS + shadcn/ui
  server/   Express + TypeScript
docs/       Project blueprint, backend design, epics
```

## Commands

```bash
npm install            # install all workspaces
npm run dev:client     # start Next.js on http://localhost:3000
npm run dev:server     # start Express on http://localhost:4000
npm run build          # build client and server
npm run typecheck      # type-check both apps
```

## Current state

Foundation only. No authentication, catalog, booking, payment, or database integration yet.

- Frontend: `apps/client/src/app/page.tsx`
- Backend: `apps/server/src/app.ts`, health check at `GET /health`
