# EPIC-01 — Foundation & Delivery

| Field | Value |
|---|---|
| Priority | P0 |
| Status | Planned — not started |
| Dependencies | None |
| Primary refs | NFR-6, NFR-7, NFR-10; `backend/BACKEND_ARCHITECTURE.md` |
| Open decisions | Q-04; TECH_STACK undecided: API host, ODM, testing, logging, CI/CD |

## Goal
Establish runnable application shells, MongoDB connectivity, environment handling, health checks, and the baseline quality/deployment path.

## Business value
Reduces integration risk and gives every later Epic a repeatable place to build and verify work.

## Scope
- Next.js/TypeScript/Tailwind/shadcn frontend shell.
- Node.js/Express JavaScript API shell with `/api/v1`.
- MongoDB Atlas connection and environment configuration.
- Health endpoint, standard error envelope, basic request logging.
- Test harness and deployment baseline within confirmed tools.

## Out of scope
- Authentication, catalog, booking, payment, ticketing, dashboards.
- Choosing undecided libraries/tools from `TECH_STACK.md`.
- Email/SMS/notification setup and Stripe.

## User Stories

### US-01-01 — Frontend application shell
**Acceptance criteria**
- The Next.js app builds and runs with TypeScript, Tailwind, and shadcn/ui.
- Placeholder Guest/Passenger/Operator/Admin routes exist without business logic.
- No excluded integration or service is present.

**Tasks**
- T-01-01-1 Create frontend app structure and route placeholders.
- T-01-01-2 Configure Tailwind and shadcn/ui baseline.
- T-01-01-3 Verify build and document local start.

### US-01-02 — Express API skeleton
**Acceptance criteria**
- API starts on Node.js/Express and exposes `/health` and `/api/v1`.
- Unknown routes return the standard `NOT_FOUND` error.
- `/health` returns service status without exposing secrets.

**Tasks**
- T-01-02-1 Create Express app, route mounting, and middleware chain.
- T-01-02-2 Implement `/health`.
- T-01-02-3 Implement standard response/error envelope.

### US-01-03 — MongoDB Atlas connection and configuration
**Acceptance criteria**
- Connection string and secrets come from environment configuration.
- No credentials are committed to the repository.
- Connection failure is reported clearly and does not silently proceed.

**Tasks**
- T-01-03-1 Add environment variable contract and example values.
- T-01-03-2 Implement Atlas connection lifecycle.
- T-01-03-3 Document local/Atlas setup and failure behavior.

### US-01-04 — Test harness baseline
**Acceptance criteria**
- A documented test command runs at least one API smoke test.
- Test setup is isolated from production data/configuration.
- The chosen framework is recorded before use.

**Tasks**
- T-01-04-1 Select testing framework (decision-gated).
- T-01-04-2 Add health/error smoke tests.
- T-01-04-3 Add test execution to the delivery workflow.

### US-01-05 — Deployment baseline
**Acceptance criteria**
- Frontend deploys to Vercel and can call the API.
- API hosting is configured according to the resolved Q-04 decision.
- Environment variables are documented for each environment.
- No excluded service appears in deployment configuration.

**Tasks**
- T-01-05-1 Resolve API hosting scope (decision-gated Q-04).
- T-01-05-2 Configure Vercel and API deployment prerequisites.
- T-01-05-3 Run a deployed smoke test and record the runbook.

## Risks
- Express hosting on Vercel may affect long-running hold expiry and callbacks `[OPEN Q-04]`.
- ODM, logging, testing, and CI/CD choices remain undecided in `TECH_STACK.md`.
- Environment drift between local and deployed environments.
