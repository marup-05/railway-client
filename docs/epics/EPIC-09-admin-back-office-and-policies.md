# EPIC-09 — Admin Back-Office & Policies

| Field | Value |
|---|---|
| Priority | P1 |
| Status | Planned — not started |
| Dependencies | EPIC-02, EPIC-04, EPIC-07, EPIC-08 |
| Primary refs | FR-7; `backend/API_ROUTES.md` Admin Operations/Settings |
| Open decisions | Q-04, Q-06, Q-12, Q-13 |

## Goal
Provide Admin oversight of users, bookings, payments, system settings, and cancellation/refund policy configuration.

## Business value
Centralizes governance and makes cancellation/refund behavior configurable rather than hardcoded.

## Scope
- Admin user management within resolved boundaries.
- Booking/payment oversight.
- System settings.
- Cancellation/refund policies with no default values.
- Admin dashboard.
- Refund execution is delivered in EPIC-10; this Epic configures policy and oversight.

## Out of scope
- Passenger cancellation UI (EPIC-10).
- Operator availability/bookings (EPIC-11).
- Approval workflow (EPIC-04).
- Notification/email tooling (excluded).

## User Stories

### US-09-01 — Admin user management
**Acceptance criteria**
- Admin can list/read users with permitted fields.
- Create/update/delete operations follow the resolved Q-13 boundary.
- Non-Admin access returns `403`.
- Sensitive fields are never exposed unintentionally.

**Tasks**
- T-09-01-1 Define allowed operations/fields (decision-gated Q-13).
- T-09-01-2 Implement list/detail.
- T-09-01-3 Implement allowed create/update/delete.
- T-09-01-4 Add RBAC/PII tests.

### US-09-02 — Admin booking oversight
**Acceptance criteria**
- Admin can list/read all bookings.
- Conditional booking mutations follow Q-13.
- Passenger/Operator cannot use Admin booking routes.
- Responses do not leak beyond the Admin boundary.

**Tasks**
- T-09-02-1 Implement booking list/detail.
- T-09-02-2 Implement conditional mutation (decision-gated Q-13).
- T-09-02-3 Add authorization tests.

### US-09-03 — Admin payment oversight
**Acceptance criteria**
- Admin can list/read payment records and verification status.
- Conditional corrections/status changes follow Q-12/Q-13.
- Provider secrets are never returned.

**Tasks**
- T-09-03-1 Implement payment list/detail.
- T-09-03-2 Implement conditional patch (decision-gated).
- T-09-03-3 Add secret-redaction tests.

### US-09-04 — Cancellation/refund policy configuration
**Acceptance criteria**
- Admin can create/list/read/update policies.
- Window/percentage values are validated but never hardcoded.
- If no policy exists, cancellation flow reports policy unavailable.
- Policy deletion follows resolved Q-06 lifecycle rules.

**Tasks**
- T-09-04-1 Define policy schema (decision-gated Q-06).
- T-09-04-2 Implement CRUD and validation.
- T-09-04-3 Implement delete/activation rules (decision-gated Q-06).
- T-09-04-4 Add no-default/no-policy tests.

### US-09-05 — System settings
**Acceptance criteria**
- Admin can read/update permitted settings.
- Invalid settings return `400`; exact keys follow Q-04/Q-13.
- Secrets are not exposed through settings responses.

**Tasks**
- T-09-05-1 Define settings keys (decision-gated).
- T-09-05-2 Implement read/update validation.
- T-09-05-3 Add redaction/authorization tests.

### US-09-06 — Admin dashboard
**Acceptance criteria**
- Admin dashboard returns approval-queue and oversight summaries from existing data.
- Only Admin can access it.
- Widget contents are limited to resolved data definitions.

**Tasks**
- T-09-06-1 Define dashboard fields.
- T-09-06-2 Implement aggregation.
- T-09-06-3 Add role/response tests.

## Risks
- Policy values/setup are unresolved `[OPEN Q-06]`.
- Admin user operations/PII are unresolved `[OPEN Q-13]`.
- Refund capability affects payment oversight `[OPEN Q-12]`.
- Settings/environment ownership is unresolved `[OPEN Q-04]`.
