# EPIC-02 — Authentication & Authorization

| Field | Value |
|---|---|
| Priority | P0 |
| Status | Planned — not started |
| Dependencies | EPIC-01 |
| Primary refs | FR-2, NFR-1; `backend/API_DETAILS.md` Authentication |
| Open decisions | Q-03, Q-05, Q-13; auth/session strategy in `TECH_STACK.md` |

## Goal
Deliver email/password and Google Login, secure sessions, role claims, and RBAC/ownership enforcement for every protected API.

## Business value
Protects booking and management operations and establishes the trust boundary for all role-specific work.

## Scope
- Passenger self-registration; email/password login.
- Google Login account linking/creation.
- Secure session lifecycle, logout, and current-user lookup.
- RBAC middleware and ownership guard.
- No email verification and no email/notification side effects.

## Out of scope
- Admin user CRUD (EPIC-09).
- Password reset/email workflows (excluded or undecided).
- Fine-grained Admin/Operator management rules `[OPEN Q-13]`.
- Booking/catalog business logic.

## User Stories

### US-02-01 — Passenger registration
**Acceptance criteria**
- Valid email/password creates a Passenger account only.
- Duplicate email returns `409`; invalid input returns `400`.
- No email verification or email message is sent.
- A role supplied in the body cannot create Admin/Operator.

**Tasks**
- T-02-01-1 Define registration DTO and validation.
- T-02-01-2 Hash password in the auth service.
- T-02-01-3 Persist Passenger user and return `UserSummary`.
- T-02-01-4 Add duplicate/role-injection tests.

### US-02-02 — Email/password login and secure session
**Acceptance criteria**
- Valid credentials create a secure session and return user/role.
- Invalid credentials return `401` without revealing account existence.
- Protected requests without a valid session return `401`.

**Tasks**
- T-02-02-1 Implement credential verification.
- T-02-02-2 Implement session creation/storage.
- T-02-02-3 Add auth middleware and tests.

### US-02-03 — Google Login
**Acceptance criteria**
- A verified Google identity links to an existing account or creates a Passenger account.
- Failed/cancelled OAuth returns an auth error and creates no session.
- Google-only accounts do not require a password.

**Tasks**
- T-02-03-1 Configure provider credentials/callback (decision-gated Q-03).
- T-02-03-2 Implement Google adapter and identity verification.
- T-02-03-3 Implement account link/create and session issue.
- T-02-03-4 Add failure-path tests.

### US-02-04 — Logout and current identity
**Acceptance criteria**
- Logout invalidates the active session.
- `GET /auth/me` returns the authenticated user and role.
- Reuse of a logged-out session returns `401`.

**Tasks**
- T-02-04-1 Implement logout invalidation.
- T-02-04-2 Implement current-user endpoint.
- T-02-04-3 Add session-reuse tests.

### US-02-05 — RBAC route protection
**Acceptance criteria**
- Public routes remain available to Guests.
- Protected routes return `401` without a session and `403` for insufficient role.
- Guest is denied booking and management actions.

**Tasks**
- T-02-05-1 Implement role middleware from the permission matrix.
- T-02-05-2 Apply guards to route groups.
- T-02-05-3 Test each role against protected routes.

### US-02-06 — Ownership guard baseline
**Acceptance criteria**
- Passengers can access only their own bookings/resources.
- Operators are restricted to own resources unless authorized.
- Unauthorized ownership access returns `403`, not leaked data.

**Tasks**
- T-02-06-1 Implement reusable ownership check.
- T-02-06-2 Apply to booking/operator resource reads.
- T-02-06-3 Define authorized-Operator exception (decision-gated Q-05).

## Risks
- Session strategy and Google credentials are unresolved `[OPEN Q-03]`.
- Operator exception semantics remain undefined `[OPEN Q-05]`.
- Admin boundaries and PII fields affect authorization `[OPEN Q-13]`.
