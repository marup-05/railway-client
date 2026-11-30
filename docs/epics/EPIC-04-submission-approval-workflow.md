# EPIC-04 — Submission & Approval Workflow

| Field | Value |
|---|---|
| Priority | P0 |
| Status | Planned — not started |
| Dependencies | EPIC-02, EPIC-03 |
| Primary refs | FR-3; `backend/API_ROUTES.md` Operator Submissions/Admin Approval |
| Open decisions | Q-05, Q-09, Q-11 |

## Goal
Implement Operator-authored catalog proposals and the Admin approval gate that publishes only Approved data.

## Business value
Ensures fares, schedules, and inventory are reviewed before passengers can book them.

## Scope
- Draft creation for trains, coaches, seat layouts, seat classes, schedules, and fare proposals.
- Submit, edit Rejected, resubmit.
- Admin review queue, detail, approve/reject.
- Ownership checks for Operators.
- Approved-only publication into the public catalog.

## Out of scope
- Public search (EPIC-05).
- Booking/payment.
- Admin user management and policies (EPIC-09).
- Audit-log UI (not confirmed).

## User Stories

### US-04-01 — Create Operator Draft
**Acceptance criteria**
- Authorized Operator can create a Draft of each confirmed resource type.
- Owner is derived from the session, not trusted from the body.
- Drafts are absent from public catalog/search.
- Invalid payloads return `400`/`422`.

**Tasks**
- T-04-01-1 Define resource-type payload validation (decision-gated Q-11).
- T-04-01-2 Implement Draft persistence with owner.
- T-04-01-3 Prevent public visibility for non-Approved states.
- T-04-01-4 Add creation/ownership tests.

### US-04-02 — Edit, submit, and resubmit
**Acceptance criteria**
- Draft and Rejected items can be edited.
- Submit moves Draft/Rejected to Pending Approval.
- Invalid transitions return `409`.
- Editing Approved items follows the resolved Q-09 rule.

**Tasks**
- T-04-02-1 Implement submission state transitions.
- T-04-02-2 Implement submit/resubmit endpoint.
- T-04-02-3 Implement conditional Approved-edit rule (decision-gated Q-09).
- T-04-02-4 Add state-machine tests.

### US-04-03 — Admin review queue
**Acceptance criteria**
- Admin can list submissions filtered by status/resource type.
- Admin can read a submission's draft payload and status.
- Non-Admin access returns `403`.

**Tasks**
- T-04-03-1 Implement admin review list/detail queries.
- T-04-03-2 Add filters/pagination.
- T-04-03-3 Add RBAC tests.

### US-04-04 — Approve or reject
**Acceptance criteria**
- Approving publishes the resource to the public catalog and makes related schedules/fares bookable.
- Rejecting sets Rejected and allows Operator edit/resubmit.
- Only valid review states can transition; conflicting transitions return `409`.
- Rejection-note requirement follows `[OPEN Q-09]`.

**Tasks**
- T-04-04-1 Implement approval/rejection service.
- T-04-04-2 Publish Approved records to canonical collections.
- T-04-04-3 Implement rejection-note handling (decision-gated Q-09).
- T-04-04-4 Add publication and transition tests.

### US-04-05 — Operator ownership enforcement
**Acceptance criteria**
- Operator cannot read/edit another Operator's submission.
- Authorized cross-Operator access follows the resolved Q-05 model.
- Denied access returns `403` without exposing payloads.

**Tasks**
- T-04-05-1 Apply ownership guard to all submission endpoints.
- T-04-05-2 Define authorized exception storage/check (decision-gated Q-05).
- T-04-05-3 Add cross-owner tests.

## Risks
- Approved-item edits/re-approval and rejection notes are unresolved `[OPEN Q-09]`.
- Authorized Operator exception is unresolved `[OPEN Q-05]`.
- Resource payload rules depend on seat/layout decisions `[OPEN Q-11]`.
- Approval bypass would expose unbookable data.
