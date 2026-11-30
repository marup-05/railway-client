# EPIC-12 — Hardening & Deployment

| Field | Value |
|---|---|
| Priority | P1 |
| Status | Planned — not started |
| Dependencies | All prior Epics |
| Primary refs | NFR-1, NFR-4–10; `backend/BACKEND_ARCHITECTURE.md` |
| Open decisions | Q-04, Q-07, Q-08, Q-14; observability/CI tools in `TECH_STACK.md` |

## Goal
Validate security, correctness, observability, accessibility, and deployment readiness for a production-minded portfolio release.

## Business value
Turns a working feature set into a demonstrable, reviewable system without overstating untested quality.

## Scope
- Security and exclusion audit.
- Observability baseline.
- Concurrency/performance verification.
- Accessibility baseline.
- Deployment and operational runbook.
- Final requirement-to-epic traceability.

## Out of scope
- New business features.
- Live SSLCommerz mode.
- Notifications/emails.
- Numeric targets not yet agreed.

## User Stories

### US-12-01 — Security and exclusion audit
**Acceptance criteria**
- RBAC and ownership checks are verified across role routes.
- Secrets are excluded from source and logs.
- Payment confirmation paths require server verification.
- No Stripe, email service, email verification, booking email, SMS, or notification integration exists.

**Tasks**
- T-12-01-1 Run route/role authorization checklist.
- T-12-01-2 Audit secrets and sensitive logs.
- T-12-01-3 Audit payment verification paths.
- T-12-01-4 Audit excluded dependencies/configuration.

### US-12-02 — Observability baseline
**Acceptance criteria**
- Health endpoint is reachable in the deployed environment.
- Structured request/error logging is enabled without PII/secrets.
- Error tracking is configured if a tool is selected.
- Logging/monitoring choice is documented.

**Tasks**
- T-12-02-1 Select logging/monitoring tooling (decision-gated).
- T-12-02-2 Implement structured logs/health checks.
- T-12-02-3 Add sensitive-data redaction.
- T-12-02-4 Verify deployed observability.

### US-12-03 — Concurrency/performance validation
**Acceptance criteria**
- Hold/booking concurrency tests pass.
- Search and confirmation performance are measured.
- Results are compared against agreed NFR targets; untested claims are removed.
- Regressions have recorded evidence.

**Tasks**
- T-12-03-1 Define measurable NFR targets (decision-gated Q-07).
- T-12-03-2 Run concurrency/load checks.
- T-12-03-3 Record results and gaps.
- T-12-03-4 Update risk/acceptance status.

### US-12-04 — Accessibility baseline
**Acceptance criteria**
- Core Guest/Passenger/Operator/Admin flows meet the agreed accessibility standard.
- Keyboard/focus/label basics are verified.
- Accessibility scope and results are documented.

**Tasks**
- T-12-04-1 Define accessibility standard (decision-gated Q-08).
- T-12-04-2 Audit core flows.
- T-12-04-3 Record fixes/waivers.

### US-12-05 — Deployment and operational runbook
**Acceptance criteria**
- Frontend, API, and Atlas environments are configured per Q-04.
- Required environment variables are documented without secret values.
- Deployed smoke tests cover health, login, search, and a Sandbox booking path.
- Rollback/operational notes exist.

**Tasks**
- T-12-05-1 Resolve API hosting/provisioning (decision-gated Q-04).
- T-12-05-2 Configure environments and secrets.
- T-12-05-3 Run deployed smoke tests.
- T-12-05-4 Write runbook/rollback notes.

### US-12-06 — Final traceability and release review
**Acceptance criteria**
- Every confirmed FR is mapped to an Epic/story or explicitly deferred.
- Remaining open questions are listed with impact.
- No documentation claims unverified availability or fixed refund values.
- Sponsor approval is recorded before release.

**Tasks**
- T-12-06-1 Build FR-to-Epic traceability check.
- T-12-06-2 Review open questions/risks.
- T-12-06-3 Prepare release review notes.

## Risks
- Deployment/API host scope is unresolved `[OPEN Q-04]`.
- Numeric NFR/accessibility targets are unresolved `[OPEN Q-07, Q-08]`.
- Solo-developer timebox is undefined `[OPEN Q-14]`.
- Undecided tooling may delay hardening tasks.
