# AGENTS.md — Agent Instructions

## Project

Railway Express Ticket Booking & Management System. Portfolio-grade, production-minded. Current state: foundation shell only (no auth, catalog, booking, payment, or MongoDB).

## Confirmed stack

- **Frontend:** Next.js 16, TypeScript, Tailwind CSS v4, shadcn/ui (`apps/client`)
- **Backend:** Node.js, Express 5, TypeScript ESM (`apps/server`)
- **Database:** MongoDB Atlas — not integrated yet
- **Deployment:** Vercel (API hosting scope undecided, Q-04)
- **Payments (planned):** SSLCommerz Sandbox with server-side verification

## Structure

```
apps/client   frontend
apps/server   Express API (/health today, /api/v1 planned)
docs/         source of truth: blueprint, backend design, epics
```

## Documentation-first workflow

1. Read `docs/01`–`07`, `docs/TECH_STACK.md`, `docs/backend/`, `docs/design/USER_FLOWS.md`, and `docs/epics/EPIC_INDEX.md` before changing code.
2. Implement only what the user explicitly requests. Do not start Epic work unprompted; all Epics are `Planned — not started`.
3. Follow the approved Epic, User Story, and task IDs. Do not invent scope outside them.
4. If a story is decision-gated by an open question (`Q-nn` in `docs/06-risks-and-open-questions.md`), stop and ask instead of guessing.
5. When behavior or decisions change, update the relevant docs in the same change.

## Coding conventions

- Keep changes minimal, typed, and consistent with surrounding code.
- Frontend: App Router, function components, `@/*` import alias, Tailwind utilities, shadcn/ui primitives.
- Backend: ESM with explicit `.js` imports, controllers → services → repositories, standard response envelope `{ success, data }` / `{ success, error }`.
- No new packages unless clearly required; prefer existing tooling.
- No refactoring or unrelated edits.

## Scope protection

- Strict exclusions: no Stripe, email services, email verification, booking emails, SMS, in-app notifications, or any notification system.
- Do not hardcode cancellation/refund values; policies are Admin-configured.
- Only Approved schedules and fares are public/bookable.
- Seat holds are exactly 10 minutes; no double booking.

## Verification

Before reporting completion:

- Run `npm run typecheck` and `npm run build`.
- Smoke-test affected endpoints/UI (e.g. `GET /health` returns 200).
- Confirm `git status` shows only intended changes and no `.env` secrets.
- Report changed files and results; state anything not verified.

## Security rules

- Never commit secrets. `.env` and `.env.*` are ignored; only `.env.example` placeholders are tracked.
- Never expose credentials in logs, responses, or client bundles.
- Enforce RBAC and ownership server-side; deny by default.
- Confirm payments only after server-side SSLCommerz verification; never trust frontend success.
- Validate all input server-side and redact sensitive data.

## Reporting

Keep responses concise. List changed files, verification results, and any remaining risks or open questions.
