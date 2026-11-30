# Backend Workflows

## Source and status
These flows implement `docs/04-user-workflows.md` and `docs/design/USER_FLOWS.md` from the backend perspective. They document orchestration, states, and decision points only. Unresolved rules stay tagged with `[OPEN Q-nn]`.

## 1. Seat Reservation / Hold

```mermaid
flowchart TD
    A[POST /reservations] --> B[Auth + RBAC + ownership]
    B --> C[Load approved schedule, fare, coach, seat layout]
    C --> D{Approved and valid selection?}
    D -->|No| E[400 or 422 - invalid/unapproved]
    D -->|Yes| F[Atomic availability check]
    F --> G{All seats free?}
    G -->|No| H[409 - seat taken]
    G -->|Yes| I[Create reservation - expiresAt = now + 10 minutes]
    I --> J[HOLD_ACTIVE]
    J --> K{Payment initiated before expiry?}
    K -->|No| L[Release seats automatically]
    K -->|Yes| M[Proceed to POST /payments/initiate]
```

**Success state:** `HOLD_ACTIVE` with exact 10-minute expiry; seats cannot be double booked.  
**Error states:** invalid/unapproved selection, seat taken, ownership denied, expired hold.  
**Services:** Reservation service, Catalog service, Availability repository.  
**Collections:** `reservations`, `availability`, `seats`, `fares`, `schedules`.  
**Unresolved:** layout representation, per-booking seat limits, expiry/transaction mechanism `[OPEN Q-11, Q-07]`.

## 2. Payment Initiation and Verification

```mermaid
flowchart TD
    A[POST /payments/initiate] --> B{Hold active?}
    B -->|No| C[409 - hold expired]
    B -->|Yes| D[Create payment and pending booking]
    D --> E[Call SSLCommerz Sandbox via server adapter]
    E --> F[Return redirect/handoff data]
    F --> G[Provider result or callback received]
    G --> H[POST /payments/sslcommerz/callback or /payments/:id/verify]
    H --> I[Server verifies with SSLCommerz]
    I --> J{Verified and matched booking/amount?}
    J -->|Yes| K[Confirm booking + unique Booking ID]
    J -->|No| L[Payment failed/unverified]
    L --> M[Release hold if still held]
```

**Success state:** verified payment → `CONFIRMED` booking with unique Booking ID.  
**Error states:** expired hold, provider failure, verification mismatch, duplicate callback. Callbacks and verify calls must be idempotent (NFR-3); mechanism undecided.  
**Never:** confirm from frontend success alone.  
**Collections:** `payments`, `bookings`, `reservations`.  
**Unresolved:** Sandbox credentials, provider adapter, Live criteria `[OPEN Q-02]`; exact callback payload `[OPEN Q-02]`.

## 3. Booking Confirmation and Ticket Issuance

```mermaid
flowchart TD
    A[Payment verified] --> B[Assign unique Booking ID]
    B --> C[Convert hold seats to booked seats]
    C --> D[Set booking CONFIRMED]
    D --> E[Passenger requests GET /bookings/:bookingId/ticket]
    E --> F{Own and confirmed?}
    F -->|No| G[403 or 404]
    F -->|Yes| H[Generate PDF + secure QR]
    H --> I[Download ticket]
```

**Success state:** PDF ticket containing Booking ID and QR for a confirmed booking.  
**Operator verification:** `POST /tickets/verify` resolves QR server-side; valid only if booking state permits `[OPEN Q-10]`.  
**Collections:** `bookings`, `tickets`.  
**Unresolved:** QR payload/signing, PDF template, verification mode, admin QR scope `[OPEN Q-10]`.

## 4. Cancellation and Refund

```mermaid
flowchart TD
    A[POST /bookings/:bookingId/cancel] --> B{Ownership and cancellable state?}
    B -->|No| C[403 or 409]
    B -->|Yes| D[Load Admin-configured policy]
    D --> E{Policy configured?}
    E -->|No| F[422 - policy unavailable]
    E -->|Yes| G[Evaluate window and percentage]
    G --> H{Cancellation allowed?}
    H -->|No| I[422 - denied by policy]
    H -->|Yes| J[Record cancellation]
    J --> K{SSLCommerz refund supported?}
    K -->|Yes| L[Initiate/track refund]
    K -->|No or unknown| M[Record unavailable/pending status]
    L --> N[Cancelled + refund status]
    M --> N
```

**Success state:** cancellation recorded; refund status visible via `GET /bookings/:bookingId/refund-status`.  
**Error states:** not owner, non-cancellable state, missing policy, policy denial, provider unsupported.  
**No fixed values:** cancellation window and percentage are Admin-configured only `[OPEN Q-06]`; refund capability `[OPEN Q-12]`.  
**Collections:** `bookings`, `cancellations`, `policies`, `refunds`, `payments`.

## 5. Submission Approval and Publishing

```mermaid
flowchart TD
    A[Operator POST /operator/submissions/:resourceType] --> B[Draft]
    B --> C[POST /submit]
    C --> D[Pending Approval]
    D --> E[Admin GET /admin/submissions]
    E --> F{Approve or reject?}
    F -->|Approve| G[Approved - publish to catalog]
    F -->|Reject| H[Rejected - Operator may edit/resubmit]
    H --> C
```

**Success state:** only Approved schedules/fares are public and bookable.  
**Error states:** unauthorized resource, invalid payload, state conflict.  
**Unresolved:** post-approval edits, rejection notes, delete rules `[OPEN Q-09]`; ownership exception `[OPEN Q-05]`.  
**Collections:** `submissions` plus canonical catalog collections.

## Cross-workflow rules

- All protected endpoints pass auth, RBAC, ownership, and validation before service logic.
- Fail closed on approval, ownership, payment verification, and seat allocation.
- Retry-sensitive paths (`sslcommerz/callback`, `:paymentId/verify`, cancel, refund) must be idempotent; implementation mechanism undecided.
- No email, SMS, in-app notification, or Stripe step exists in any workflow.
