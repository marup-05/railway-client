# API Route Catalog

## Conventions
- Paths are relative to `/api/v1` unless noted. `/health` is unversioned.
- Route prefix and names are proposed backend conventions, not new business rules.
- Access is the **minimum** required; ownership still applies.
- `Provider-verified` routes have no browser session and require server-side SSLCommerz verification.
- `Conditional` routes are planned only if the referenced open decision permits them.
- Detailed request/response/errors are in `API_DETAILS.md`; orchestration is in `BACKEND_WORKFLOWS.md`.

**Access legend:** Public = Guest allowed · Authenticated = any role · Passenger · Operator · Admin · Passenger owner · Authorized Operator `[OPEN Q-05]` · Provider-verified.

## System

| Method | Path | Purpose | Access | Expected behavior |
|---|---|---|---|---|
| GET | `/health` | API liveness check. | Public | Returns service status. |

## Authentication & Session

| Method | Path | Purpose | Access | Expected behavior |
|---|---|---|---|---|
| POST | `/auth/register` | Register with email/password. | Public | Creates a Passenger account only; no email verification. |
| POST | `/auth/login` | Email/password login. | Public | Validates credentials and creates secure session. |
| POST | `/auth/google` | Google Login callback/token exchange. | Public | Verifies Google identity, links or creates account, creates session. |
| POST | `/auth/logout` | End current session. | Authenticated | Invalidates session. |
| GET | `/auth/me` | Read current user identity and role. | Authenticated | Returns current user summary. |

## Admin User Management

| Method | Path | Purpose | Access | Expected behavior |
|---|---|---|---|---|
| GET | `/admin/users` | List users. | Admin | Returns filtered/paginated user summaries; exposed fields `[OPEN Q-13]`. |
| GET | `/admin/users/:userId` | Read one user. | Admin | Returns user detail within defined boundary `[OPEN Q-13]`. |
| POST | `/admin/users` | Create a user, e.g. Operator/Admin. | Admin, conditional | Allowed roles/fields undecided `[OPEN Q-13]`. |
| PATCH | `/admin/users/:userId` | Update user role/status/profile. | Admin, conditional | Allowed operations undecided `[OPEN Q-13]`. |
| DELETE | `/admin/users/:userId` | Delete/deactivate user. | Admin, conditional | Delete vs deactivate semantics undecided `[OPEN Q-13]`. |

## Public Catalog & Search

| Method | Path | Purpose | Access | Expected behavior |
|---|---|---|---|---|
| GET | `/stations` | List stations. | Public | Returns station catalog; sample label if applicable. |
| GET | `/routes` | List routes. | Public | Returns routes with station references. |
| GET | `/trains` | List trains. | Public | Returns trains tied to Approved data. |
| GET | `/trains/:trainId/coaches` | List coaches for a train. | Public | Returns Approved coaches for the train. |
| GET | `/seat-classes` | List seat classes. | Public | Returns Approved seat classes. |
| GET | `/coaches/:coachId/seat-layout` | Read coach-specific layout. | Public | Returns layout representation `[OPEN Q-11]`. |
| GET | `/schedules/search` | Search trains/schedules. | Public | Filters to Approved schedules/fares; origin, destination, date. |
| GET | `/schedules/:scheduleId` | Read one schedule. | Public | Returns Approved schedule detail. |
| GET | `/schedules/:scheduleId/fares` | Read fares for a schedule. | Public | Returns only Approved fares. |
| GET | `/schedules/:scheduleId/availability` | Read availability. | Public | Returns MongoDB availability, never live official data. |

## Operator Submissions

| Method | Path | Purpose | Access | Expected behavior |
|---|---|---|---|---|
| GET | `/operator/submissions` | List own submissions. | Operator | Filters by status/resource type; own scope only `[OPEN Q-05]`. |
| GET | `/operator/submissions/:submissionId` | Read own submission. | Operator | Ownership checked. |
| POST | `/operator/submissions/:resourceType` | Create Draft resource proposal. | Operator | `resourceType`: trains, coaches, seat-layouts, seat-classes, schedules, fares. |
| PATCH | `/operator/submissions/:submissionId` | Edit Draft or Rejected resource. | Operator | Re-approval after Approved undecided `[OPEN Q-09]`. |
| POST | `/operator/submissions/:submissionId/submit` | Submit for approval. | Operator | Moves Draft/Rejected to Pending Approval. |
| DELETE | `/operator/submissions/:submissionId` | Remove a submission. | Operator, conditional | Allowed states undecided `[OPEN Q-09]`. |

## Admin Approval

| Method | Path | Purpose | Access | Expected behavior |
|---|---|---|---|---|
| GET | `/admin/submissions` | Review queue. | Admin | Lists submissions by status/resource type. |
| GET | `/admin/submissions/:submissionId` | Read submission detail. | Admin | Returns draft payload and current status. |
| POST | `/admin/submissions/:submissionId/approve` | Approve submission. | Admin | Sets Approved; publishes to public catalog. Edge rules `[OPEN Q-09]`. |
| POST | `/admin/submissions/:submissionId/reject` | Reject submission. | Admin | Sets Rejected; Operator may edit/resubmit. Notes requirement `[OPEN Q-09]`. |

## Reservations & Holds

| Method | Path | Purpose | Access | Expected behavior |
|---|---|---|---|---|
| POST | `/reservations` | Hold selected seats for 10 minutes. | Passenger or Authorized Operator | Atomic availability check; prevents double booking. |
| GET | `/reservations/:reservationId` | Read hold status. | Owner or Authorized Operator | Returns hold state and expiry. |
| DELETE | `/reservations/:reservationId` | Cancel hold early. | Owner or Authorized Operator | Releases held seats. |

## Passenger Bookings

| Method | Path | Purpose | Access | Expected behavior |
|---|---|---|---|---|
| GET | `/bookings` | List own booking history. | Passenger owner or Authorized Operator | Returns bookings scoped to identity ownership. |
| GET | `/bookings/:bookingId` | Read one booking. | Passenger owner or Authorized Operator | Returns booking status and details. |
| POST | `/bookings/:bookingId/cancel` | Request cancellation. | Passenger owner, Authorized Operator, or Admin | Evaluates configured policy; no fixed rule. |
| GET | `/bookings/:bookingId/cancellation` | Read cancellation decision/status. | Passenger owner, Authorized Operator, or Admin | Returns cancellation state. |
| GET | `/bookings/:bookingId/refund-status` | Check refund status. | Passenger owner, Authorized Operator, or Admin | Returns provider/policy-dependent status `[OPEN Q-12]`. |

## Payments

| Method | Path | Purpose | Access | Expected behavior |
|---|---|---|---|---|
| POST | `/payments/initiate` | Start SSLCommerz Sandbox payment. | Passenger or Authorized Operator | Requires active hold; returns provider redirect/handoff data. |
| GET | `/payments/:paymentId/status` | Read payment status. | Passenger owner, Authorized Operator, or Admin | Returns current payment state. |
| POST | `/payments/:paymentId/verify` | Server-verify provider result. | Passenger owner, Authorized Operator, or Admin | Calls SSLCommerz; never trusts frontend success. |
| POST | `/payments/sslcommerz/callback` | Provider callback/webhook. | Provider-verified | Server verification, idempotent confirmation or failure. |
| POST | `/payments/sslcommerz/refund-callback` | Provider refund callback. | Provider-verified, conditional | Included only if SSLCommerz supports refunds `[OPEN Q-12]`. |

## Tickets & QR

| Method | Path | Purpose | Access | Expected behavior |
|---|---|---|---|---|
| GET | `/bookings/:bookingId/ticket` | Download PDF ticket. | Passenger owner or Authorized Operator | Returns PDF with unique Booking ID and secure QR `[OPEN Q-10]`. |
| POST | `/tickets/verify` | Verify presented QR. | Operator or Admin if required | Resolves QR server-side; returns valid/invalid `[OPEN Q-10]`. |

## Admin Operations

| Method | Path | Purpose | Access | Expected behavior |
|---|---|---|---|---|
| GET | `/admin/bookings` | List all bookings. | Admin | Oversight list. |
| GET | `/admin/bookings/:bookingId` | Read any booking. | Admin | Detail view. |
| PATCH | `/admin/bookings/:bookingId` | Manage booking state. | Admin, conditional | Allowed transitions undecided `[OPEN Q-13]`. |
| GET | `/admin/payments` | List payments. | Admin | Oversight list. |
| GET | `/admin/payments/:paymentId` | Read payment detail. | Admin | Provider and verification status. |
| PATCH | `/admin/payments/:paymentId` | Manage payment record. | Admin, conditional | Allowed corrections/statuses undecided `[OPEN Q-12, Q-13]`. |
| GET | `/admin/cancellations` | List cancellations. | Admin | Oversight list. |
| GET | `/admin/cancellations/:cancellationId` | Read cancellation detail. | Admin | Policy evaluation and refund state. |
| POST | `/admin/cancellations/:cancellationId/refund` | Initiate refund. | Admin, conditional | Only if policy allows and provider supports `[OPEN Q-06, Q-12]`. |
| GET | `/admin/refunds/:refundId` | Read refund detail. | Admin, conditional | Provider status mapping undecided `[OPEN Q-12]`. |

## Admin Settings & Policies

| Method | Path | Purpose | Access | Expected behavior |
|---|---|---|---|---|
| GET | `/admin/settings` | Read system settings. | Admin | Exact settings keys undecided `[OPEN Q-04, Q-13]`. |
| PATCH | `/admin/settings` | Update system settings. | Admin | Server-side validation; exact keys undecided. |
| GET | `/admin/cancellation-policies` | List cancellation/refund policies. | Admin | Values not predefined `[OPEN Q-06]`. |
| POST | `/admin/cancellation-policies` | Create policy. | Admin | Stores Admin-configured window/percentage `[OPEN Q-06]`. |
| GET | `/admin/cancellation-policies/:policyId` | Read policy. | Admin | Returns configured values. |
| PATCH | `/admin/cancellation-policies/:policyId` | Update policy. | Admin | Stores new configured values. |
| DELETE | `/admin/cancellation-policies/:policyId` | Remove policy. | Admin, conditional | Lifecycle rules undecided `[OPEN Q-06]`. |

## Operator Operations

| Method | Path | Purpose | Access | Expected behavior |
|---|---|---|---|---|
| GET | `/operator/availability` | Read availability for own resources. | Operator | Ownership checked `[OPEN Q-05]`. |
| PATCH | `/operator/availability/:availabilityId` | Manage seat availability. | Operator | Own/resource scope checked; exact fields `[OPEN Q-11]`. |
| GET | `/operator/bookings` | List authorized bookings. | Operator | Only own/authorized bookings `[OPEN Q-05]`. |
| GET | `/operator/bookings/:bookingId` | Read authorized booking. | Operator | Ownership checked. |
| GET | `/operator/bookings/:bookingId/passenger-details` | View relevant passenger details. | Operator | Relevant fields undecided `[OPEN Q-13]`. |

## Dashboards

| Method | Path | Purpose | Access | Expected behavior |
|---|---|---|---|---|
| GET | `/dashboard/passenger` | Passenger summary. | Passenger | Aggregates own bookings; widgets undecided. |
| GET | `/dashboard/operator` | Operator summary. | Operator | Aggregates own submissions/availability/bookings; widgets undecided. |
| GET | `/dashboard/admin` | Admin summary. | Admin | Aggregates approval queue and system oversight data; widgets undecided. |
