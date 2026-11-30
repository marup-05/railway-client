# API Details

## Conventions

**Success envelope (proposed convention)**
- `Ok(data)` → `200` with `{ "success": true, "data": ... }`
- `Created(data)` → `201` with the same envelope
- `Accepted(data)` → `202` with the same envelope
- `NoContent` → `204`
- `Pdf(buffer)` → `200`, binary PDF response with unique Booking ID and QR

**Error envelope:** `{ "success": false, "error": { "code": "...", "message": "...", "details": [...] } }`

**Error shorthand:** `VALIDATION` 400 · `UNAUTH` 401 · `FORBIDDEN` 403 · `NOT_FOUND` 404 · `CONFLICT` 409 · `UNPROCESSABLE` 422 · `PROVIDER` 502/504 · `SERVER` 500.

**Request notation:** `P:` path param · `Q:` query param · `B:` JSON body.  
**Shared shapes (exact fields unresolved where referenced):**
- `UserSummary`: id, role, status, permitted profile fields `[OPEN Q-13]`.
- `SubmissionPayload`: resource-specific draft fields `[OPEN Q-01, Q-09, Q-11]`.
- `PassengerDetails`: fields permitted for booking/passenger view `[OPEN Q-13]`.
- `ProviderPayload` / `ProviderRefundPayload`: SSLCommerz payload shape `[OPEN Q-02, Q-12]`.
- `PolicyPayload`: cancellation window and refund percentage values `[OPEN Q-06]`.
- `SettingsPayload`: system setting keys `[OPEN Q-04, Q-13]`.
- `DashboardSummary`: aggregate fields derived from existing data; exact widgets undecided.

## System

| Endpoint | Access | Request | Success | Errors | Behavior |
|---|---|---|---|---|---|
| `GET /health` | Public | none | `Ok({status})` | `SERVER` | Reports API liveness only. |

## Authentication & Session

| Endpoint | Access | Request | Success | Errors | Behavior |
|---|---|---|---|---|---|
| `POST /auth/register` | Public | `B: email, password` | `Created(UserSummary)` | `VALIDATION, CONFLICT, SERVER` | Creates Passenger account; no email verification; role in body rejected. |
| `POST /auth/login` | Public | `B: email, password` | `Ok({session, user: UserSummary})` | `VALIDATION, UNAUTH, SERVER` | Validates hashed password and creates secure session. |
| `POST /auth/google` | Public | `B: ProviderPayload` (Google credential/code) | `Ok({session, user: UserSummary})` | `VALIDATION, UNAUTH, PROVIDER, SERVER` | Verifies Google identity, links/creates account, creates session. |
| `POST /auth/logout` | Authenticated | `P: none` | `NoContent` | `UNAUTH, SERVER` | Invalidates current secure session. |
| `GET /auth/me` | Authenticated | none | `Ok(UserSummary)` | `UNAUTH, SERVER` | Returns current identity and role. |

## Admin User Management

| Endpoint | Access | Request | Success | Errors | Behavior |
|---|---|---|---|---|---|
| `GET /admin/users` | Admin | `Q: role?, status?, page?, limit?` | `Ok({items:[UserSummary], meta})` | `UNAUTH, FORBIDDEN, VALIDATION, SERVER` | Lists users with permitted fields `[OPEN Q-13]`. |
| `GET /admin/users/:userId` | Admin | `P: userId` | `Ok(UserSummary)` | `UNAUTH, FORBIDDEN, NOT_FOUND, SERVER` | Returns one user within Admin boundary `[OPEN Q-13]`. |
| `POST /admin/users` | Admin, conditional | `B: role, userFields` | `Created(UserSummary)` | `VALIDATION, FORBIDDEN, CONFLICT, SERVER` | Creates user; allowed roles/fields undecided `[OPEN Q-13]`. |
| `PATCH /admin/users/:userId` | Admin, conditional | `P: userId`, `B: patch` | `Ok(UserSummary)` | `VALIDATION, FORBIDDEN, NOT_FOUND, CONFLICT, SERVER` | Updates allowed user fields; operations undecided `[OPEN Q-13]`. |
| `DELETE /admin/users/:userId` | Admin, conditional | `P: userId` | `NoContent` | `FORBIDDEN, NOT_FOUND, CONFLICT, SERVER` | Delete vs deactivate semantics undecided `[OPEN Q-13]`. |

## Public Catalog & Search

| Endpoint | Access | Request | Success | Errors | Behavior |
|---|---|---|---|---|---|
| `GET /stations` | Public | `Q: page?, limit?` | `Ok({items, meta})` | `VALIDATION, SERVER` | Returns stations; sample-labeled if applicable `[OPEN Q-01]`. |
| `GET /routes` | Public | `Q: page?, limit?` | `Ok({items, meta})` | `VALIDATION, SERVER` | Returns routes and station references. |
| `GET /trains` | Public | `Q: routeId?, page?, limit?` | `Ok({items, meta})` | `VALIDATION, SERVER` | Returns trains linked to Approved data. |
| `GET /trains/:trainId/coaches` | Public | `P: trainId` | `Ok([coachSummary])` | `VALIDATION, NOT_FOUND, SERVER` | Returns Approved coaches for the train. |
| `GET /seat-classes` | Public | none | `Ok([seatClassSummary])` | `SERVER` | Returns Approved seat classes. |
| `GET /coaches/:coachId/seat-layout` | Public | `P: coachId` | `Ok({layout})` | `VALIDATION, NOT_FOUND, SERVER` | Returns coach-specific layout representation `[OPEN Q-11]`. |
| `GET /schedules/search` | Public | `Q: origin, destination, date` | `Ok({items:[scheduleSummary], meta})` | `VALIDATION, SERVER` | Returns only Approved schedules/fares. |
| `GET /schedules/:scheduleId` | Public | `P: scheduleId` | `Ok(scheduleDetail)` | `VALIDATION, NOT_FOUND, SERVER` | Returns Approved schedule detail. |
| `GET /schedules/:scheduleId/fares` | Public | `P: scheduleId` | `Ok([fareSummary])` | `VALIDATION, NOT_FOUND, SERVER` | Returns only Approved fares. |
| `GET /schedules/:scheduleId/availability` | Public | `P: scheduleId`, `Q: coachId?, seatClassId?` | `Ok({availability, isSample})` | `VALIDATION, NOT_FOUND, SERVER` | Reads MongoDB availability; never live official data. |

## Operator Submissions

| Endpoint | Access | Request | Success | Errors | Behavior |
|---|---|---|---|---|---|
| `GET /operator/submissions` | Operator | `Q: status?, resourceType?` | `Ok({items, meta})` | `UNAUTH, FORBIDDEN, VALIDATION, SERVER` | Lists own submissions only `[OPEN Q-05]`. |
| `GET /operator/submissions/:submissionId` | Operator | `P: submissionId` | `Ok(submissionDetail)` | `UNAUTH, FORBIDDEN, NOT_FOUND, SERVER` | Ownership checked before read. |
| `POST /operator/submissions/:resourceType` | Operator | `P: resourceType`, `B: SubmissionPayload` | `Created(submissionDetail)` | `VALIDATION, FORBIDDEN, UNPROCESSABLE, SERVER` | Creates Draft; resourceType enum defined in route catalog. |
| `PATCH /operator/submissions/:submissionId` | Operator | `P: submissionId`, `B: partial SubmissionPayload` | `Ok(submissionDetail)` | `VALIDATION, FORBIDDEN, CONFLICT, UNPROCESSABLE, SERVER` | Edits editable states; Approved edit rules `[OPEN Q-09]`. |
| `POST /operator/submissions/:submissionId/submit` | Operator | `P: submissionId` | `Ok(submissionDetail)` | `FORBIDDEN, CONFLICT, UNPROCESSABLE, SERVER` | Moves Draft/Rejected to Pending Approval. |
| `DELETE /operator/submissions/:submissionId` | Operator, conditional | `P: submissionId` | `NoContent` | `FORBIDDEN, NOT_FOUND, CONFLICT, SERVER` | Allowed states undecided `[OPEN Q-09]`. |

## Admin Approval

| Endpoint | Access | Request | Success | Errors | Behavior |
|---|---|---|---|---|---|
| `GET /admin/submissions` | Admin | `Q: status?, resourceType?` | `Ok({items, meta})` | `UNAUTH, FORBIDDEN, VALIDATION, SERVER` | Returns review queue. |
| `GET /admin/submissions/:submissionId` | Admin | `P: submissionId` | `Ok(submissionDetail)` | `UNAUTH, FORBIDDEN, NOT_FOUND, SERVER` | Returns draft payload and status. |
| `POST /admin/submissions/:submissionId/approve` | Admin | `P: submissionId` | `Ok(submissionDetail)` | `FORBIDDEN, NOT_FOUND, CONFLICT, UNPROCESSABLE, SERVER` | Sets Approved and publishes to public catalog; edge rules `[OPEN Q-09]`. |
| `POST /admin/submissions/:submissionId/reject` | Admin | `P: submissionId`, `B: rejectionNote?` | `Ok(submissionDetail)` | `FORBIDDEN, NOT_FOUND, CONFLICT, VALIDATION, SERVER` | Sets Rejected; note requirement `[OPEN Q-09]`. |

## Reservations & Holds

| Endpoint | Access | Request | Success | Errors | Behavior |
|---|---|---|---|---|---|
| `POST /reservations` | Passenger owner or Authorized Operator | `B: scheduleId, fareId, coachId?, seatIds[], seatClassId?` | `Created({reservationId, expiresAt, seats})` | `VALIDATION, UNAUTH, FORBIDDEN, CONFLICT, UNPROCESSABLE, SERVER` | Atomically holds seats for exactly 10 minutes; no double booking. |
| `GET /reservations/:reservationId` | Owner or Authorized Operator | `P: reservationId` | `Ok(reservationDetail)` | `UNAUTH, FORBIDDEN, NOT_FOUND, SERVER` | Returns hold state and expiry. |
| `DELETE /reservations/:reservationId` | Owner or Authorized Operator | `P: reservationId` | `NoContent` | `UNAUTH, FORBIDDEN, NOT_FOUND, CONFLICT, SERVER` | Releases held seats early. |

## Passenger Bookings

| Endpoint | Access | Request | Success | Errors | Behavior |
|---|---|---|---|---|---|
| `GET /bookings` | Passenger owner or Authorized Operator | `Q: status?, page?, limit?` | `Ok({items, meta})` | `UNAUTH, FORBIDDEN, VALIDATION, SERVER` | Returns scoped booking history. |
| `GET /bookings/:bookingId` | Passenger owner or Authorized Operator | `P: bookingId` | `Ok(bookingDetail)` | `UNAUTH, FORBIDDEN, NOT_FOUND, SERVER` | Returns booking and payment status summary. |
| `POST /bookings/:bookingId/cancel` | Passenger owner, Authorized Operator, or Admin | `P: bookingId`, `B: reason?` | `Accepted(cancellationDetail)` | `VALIDATION, UNAUTH, FORBIDDEN, NOT_FOUND, CONFLICT, UNPROCESSABLE, SERVER` | Evaluates Admin-configured policy; reason use `[OPEN Q-06]`. |
| `GET /bookings/:bookingId/cancellation` | Passenger owner, Authorized Operator, or Admin | `P: bookingId` | `Ok(cancellationDetail)` | `UNAUTH, FORBIDDEN, NOT_FOUND, SERVER` | Returns cancellation state and decision. |
| `GET /bookings/:bookingId/refund-status` | Passenger owner, Authorized Operator, or Admin | `P: bookingId` | `Ok({refundStatus, providerRef?})` | `UNAUTH, FORBIDDEN, NOT_FOUND, SERVER` | Returns provider/policy-dependent status `[OPEN Q-12]`. |

## Payments

| Endpoint | Access | Request | Success | Errors | Behavior |
|---|---|---|---|---|---|
| `POST /payments/initiate` | Passenger or Authorized Operator | `B: holdId, PassengerDetails` | `Created({paymentId, bookingId?, redirectData})` | `VALIDATION, UNAUTH, FORBIDDEN, CONFLICT, UNPROCESSABLE, PROVIDER, SERVER` | Requires active hold; creates payment/booking draft through server. |
| `GET /payments/:paymentId/status` | Passenger owner, Authorized Operator, or Admin | `P: paymentId` | `Ok(paymentDetail)` | `UNAUTH, FORBIDDEN, NOT_FOUND, SERVER` | Returns current payment state. |
| `POST /payments/:paymentId/verify` | Passenger owner, Authorized Operator, or Admin | `P: paymentId`, `B: ProviderPayload?` | `Ok(bookingSummary)` | `VALIDATION, UNAUTH, FORBIDDEN, NOT_FOUND, CONFLICT, UNPROCESSABLE, PROVIDER, SERVER` | Server-verifies with SSLCommerz; confirms only on verified match. |
| `POST /payments/sslcommerz/callback` | Provider-verified | `B: ProviderPayload` | `Accepted({receipt})` | `VALIDATION, CONFLICT, PROVIDER, SERVER` | Idempotent server verification and booking state update. |
| `POST /payments/sslcommerz/refund-callback` | Provider-verified, conditional | `B: ProviderRefundPayload` | `Accepted({receipt})` | `VALIDATION, CONFLICT, PROVIDER, SERVER` | Supported only if provider refunds exist `[OPEN Q-12]`. |

## Tickets & QR

| Endpoint | Access | Request | Success | Errors | Behavior |
|---|---|---|---|---|---|
| `GET /bookings/:bookingId/ticket` | Passenger owner or Authorized Operator | `P: bookingId` | `Pdf(buffer)` | `UNAUTH, FORBIDDEN, NOT_FOUND, CONFLICT, SERVER` | Generates PDF with unique Booking ID and secure QR `[OPEN Q-10]`. |
| `POST /tickets/verify` | Operator or Admin if required | `B: qrPayload or bookingId` | `Ok({valid, bookingSummary})` | `VALIDATION, UNAUTH, FORBIDDEN, NOT_FOUND, UNPROCESSABLE, SERVER` | Server resolves QR; no client-only trust `[OPEN Q-10]`. |

## Admin Operations

| Endpoint | Access | Request | Success | Errors | Behavior |
|---|---|---|---|---|---|
| `GET /admin/bookings` | Admin | `Q: status?, page?, limit?` | `Ok({items, meta})` | `UNAUTH, FORBIDDEN, VALIDATION, SERVER` | Returns all bookings for oversight. |
| `GET /admin/bookings/:bookingId` | Admin | `P: bookingId` | `Ok(bookingDetail)` | `UNAUTH, FORBIDDEN, NOT_FOUND, SERVER` | Returns any booking detail. |
| `PATCH /admin/bookings/:bookingId` | Admin, conditional | `P: bookingId`, `B: patch` | `Ok(bookingDetail)` | `VALIDATION, FORBIDDEN, NOT_FOUND, CONFLICT, UNPROCESSABLE, SERVER` | Allowed state changes undecided `[OPEN Q-13]`. |
| `GET /admin/payments` | Admin | `Q: status?, page?, limit?` | `Ok({items, meta})` | `UNAUTH, FORBIDDEN, VALIDATION, SERVER` | Returns all payments. |
| `GET /admin/payments/:paymentId` | Admin | `P: paymentId` | `Ok(paymentDetail)` | `UNAUTH, FORBIDDEN, NOT_FOUND, SERVER` | Returns provider and verification status. |
| `PATCH /admin/payments/:paymentId` | Admin, conditional | `P: paymentId`, `B: patch` | `Ok(paymentDetail)` | `VALIDATION, FORBIDDEN, NOT_FOUND, CONFLICT, UNPROCESSABLE, SERVER` | Allowed corrections/statuses undecided `[OPEN Q-12, Q-13]`. |
| `GET /admin/cancellations` | Admin | `Q: status?, page?, limit?` | `Ok({items, meta})` | `UNAUTH, FORBIDDEN, VALIDATION, SERVER` | Returns cancellations. |
| `GET /admin/cancellations/:cancellationId` | Admin | `P: cancellationId` | `Ok(cancellationDetail)` | `UNAUTH, FORBIDDEN, NOT_FOUND, SERVER` | Returns policy evaluation and refund state. |
| `POST /admin/cancellations/:cancellationId/refund` | Admin, conditional | `P: cancellationId` | `Accepted(refundDetail)` | `FORBIDDEN, NOT_FOUND, CONFLICT, UNPROCESSABLE, PROVIDER, SERVER` | Initiates refund if policy and provider allow `[OPEN Q-06, Q-12]`. |
| `GET /admin/refunds/:refundId` | Admin, conditional | `P: refundId` | `Ok(refundDetail)` | `FORBIDDEN, NOT_FOUND, SERVER` | Returns provider status mapping `[OPEN Q-12]`. |

## Admin Settings & Policies

| Endpoint | Access | Request | Success | Errors | Behavior |
|---|---|---|---|---|---|
| `GET /admin/settings` | Admin | none | `Ok(settings)` | `UNAUTH, FORBIDDEN, SERVER` | Returns settings; exact keys `[OPEN Q-04, Q-13]`. |
| `PATCH /admin/settings` | Admin | `B: SettingsPayload` | `Ok(settings)` | `VALIDATION, FORBIDDEN, SERVER` | Updates validated settings. |
| `GET /admin/cancellation-policies` | Admin | `Q: page?, limit?` | `Ok({items, meta})` | `UNAUTH, FORBIDDEN, VALIDATION, SERVER` | Returns configured policies; no fixed values assumed. |
| `POST /admin/cancellation-policies` | Admin | `B: PolicyPayload` | `Created(policyDetail)` | `VALIDATION, FORBIDDEN, CONFLICT, SERVER` | Stores Admin-configured values `[OPEN Q-06]`. |
| `GET /admin/cancellation-policies/:policyId` | Admin | `P: policyId` | `Ok(policyDetail)` | `FORBIDDEN, NOT_FOUND, SERVER` | Returns one policy. |
| `PATCH /admin/cancellation-policies/:policyId` | Admin | `P: policyId`, `B: partial PolicyPayload` | `Ok(policyDetail)` | `VALIDATION, FORBIDDEN, NOT_FOUND, SERVER` | Updates configured values. |
| `DELETE /admin/cancellation-policies/:policyId` | Admin, conditional | `P: policyId` | `NoContent` | `FORBIDDEN, NOT_FOUND, CONFLICT, SERVER` | Lifecycle rules undecided `[OPEN Q-06]`. |

## Operator Operations

| Endpoint | Access | Request | Success | Errors | Behavior |
|---|---|---|---|---|---|
| `GET /operator/availability` | Operator | `Q: scheduleId?, coachId?` | `Ok({items, meta})` | `UNAUTH, FORBIDDEN, VALIDATION, SERVER` | Returns own/authorized availability `[OPEN Q-05]`. |
| `PATCH /operator/availability/:availabilityId` | Operator | `P: availabilityId`, `B: patch` | `Ok(availabilityDetail)` | `VALIDATION, FORBIDDEN, NOT_FOUND, CONFLICT, UNPROCESSABLE, SERVER` | Updates permitted availability fields `[OPEN Q-11]`. |
| `GET /operator/bookings` | Operator | `Q: scheduleId?, status?` | `Ok({items, meta})` | `UNAUTH, FORBIDDEN, VALIDATION, SERVER` | Returns authorized bookings only `[OPEN Q-05]`. |
| `GET /operator/bookings/:bookingId` | Operator | `P: bookingId` | `Ok(bookingDetail)` | `UNAUTH, FORBIDDEN, NOT_FOUND, SERVER` | Ownership checked. |
| `GET /operator/bookings/:bookingId/passenger-details` | Operator | `P: bookingId` | `Ok({passengerDetails})` | `UNAUTH, FORBIDDEN, NOT_FOUND, SERVER` | Returns only relevant permitted fields `[OPEN Q-13]`. |

## Dashboards

| Endpoint | Access | Request | Success | Errors | Behavior |
|---|---|---|---|---|---|
| `GET /dashboard/passenger` | Passenger | none | `Ok(DashboardSummary)` | `UNAUTH, FORBIDDEN, SERVER` | Aggregates own bookings/refund statuses. |
| `GET /dashboard/operator` | Operator | none | `Ok(DashboardSummary)` | `UNAUTH, FORBIDDEN, SERVER` | Aggregates own submissions/availability/bookings. |
| `GET /dashboard/admin` | Admin | none | `Ok(DashboardSummary)` | `UNAUTH, FORBIDDEN, SERVER` | Aggregates approval queue and oversight data. |
