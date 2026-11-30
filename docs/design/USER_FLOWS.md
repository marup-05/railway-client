# User Flow Architecture — Railway Express Ticket Booking & Management System

## Scope and sources
- **Source of truth:** `docs/01`–`07` (v0.2 blueprint). This document visualizes established flows only; it does not invent business rules.
- **Roles:** Guest (read-only), Passenger, Operator, Admin. RBAC and ownership checks apply to all protected actions.
- **Confirmed rules:** only Approved schedules/fares are public/bookable; 10-minute seat hold with auto-release and no double booking; SSLCommerz Sandbox with server-side verification only; unique Booking ID; downloadable PDF ticket with secure QR; Admin-configured cancellation/refund policy (no fixed values).
- **Strict exclusions:** no Stripe; no email service/verification/booking emails; no SMS/in-app notifications.
- **Unresolved:** items marked `[OPEN Q-nn]` are tracked in `../06-risks-and-open-questions.md`.

## Legend
| Symbol | Meaning |
|---|---|
| Rounded rectangle | User action / entry |
| Rectangle | System action / response |
| Diamond | Decision point |
| `((Success))` / `((Error))` | Terminal outcome |

---

## 1. System-wide Overview

```mermaid
flowchart TD
    U[User enters system] --> R{Role / session?}
    R -->|Guest| G[Browse trains & schedules]
    R -->|Passenger| P[Passenger dashboard & booking]
    R -->|Operator| O[Operator dashboard & operations]
    R -->|Admin| A[Admin dashboard & controls]

    G --> S[Search approved schedules]
    S --> L{Login to book?}
    L -->|No| GB((Browse only))
    L -->|Yes| AUTH[Authenticate]

    P --> AUTH
    O --> AUTH
    A --> AUTH

    AUTH -->|Success| ROLE{Authorized role action}
    AUTH -->|Failure| AERR((Auth error))

    ROLE -->|Passenger| B[Select seats & hold 10 min]
    B --> PAY[SSLCommerz Sandbox payment]
    PAY --> VER{Server-side verification}
    VER -->|Verified| CONF[Confirm booking + Booking ID]
    CONF --> TKT[PDF ticket + secure QR]
    TKT --> SELF[History / cancel / refund status]
    VER -->|Failed or expired| BF((Booking not confirmed))

    ROLE -->|Operator| SUB[Create/submit catalog resources]
    SUB --> APR{Admin review}
    APR -->|Approved| PUB[Public & bookable]
    APR -->|Rejected| REJ[Edit & resubmit]
    ROLE -->|Operator| OPS[Manage availability / verify QR]

    ROLE -->|Admin| ADM[Approve submissions / manage users, bookings, payments, policies]
    ADM --> PUB
```

**Explanation:** The overview routes users by role. Guests can only browse Approved data. All booking and management actions require authenticated RBAC access. Booking confirmation depends on hold validity and server-side payment verification, not frontend success.

---

## 2. Authentication & Access Control

```mermaid
flowchart TD
    A[User selects Login/Register] --> M{Method}
    M -->|Email/Password| E[Submit credentials]
    M -->|Google Login| G[Google OAuth flow]

    E --> EV{Valid & account state ok?}
    G --> GV{OAuth success & account linked/created?}

    EV -->|No| E1((Error: invalid credentials / validation))
    GV -->|No| G1((Error: OAuth failed/cancelled))

    EV -->|Yes| S[Create secure session]
    GV -->|Yes| S
    S --> RBAC[Attach role + ownership context]
    RBAC --> D{Role dashboard}
    D -->|Passenger| PD((Passenger dashboard))
    D -->|Operator| OD((Operator dashboard))
    D -->|Admin| AD((Admin dashboard))

    P[Protected API request] --> C{Session valid & RBAC/ownership allowed?}
    C -->|Yes| OK((Request processed))
    C -->|No| DENY((401/403 error))
```

**User actions:** choose email/password or Google; submit credentials or complete OAuth; request protected resources.  
**System responses:** validate server-side, hash passwords, create secure session, enforce RBAC/ownership, return dashboard or error. No email verification step exists.  
**Unresolved:** Google OAuth credential/callback ownership `[OPEN Q-03]`; Admin user-management boundaries `[OPEN Q-13]`.

---

## 3. Train Search & Schedule Browsing

```mermaid
flowchart TD
    A[Guest/Passenger enters search] --> I[Provide origin, destination, date]
    I --> V{Input valid?}
    V -->|No| VE((Validation error))
    V -->|Yes| Q[Query MongoDB catalog]
    Q --> F[Filter: Approved schedules/fares only]
    F --> R{Results found?}
    R -->|No| NR((No approved results))
    R -->|Yes| D[Display schedules, fares, availability]
    D --> LBL[Show sample-data label when applicable]
    LBL --> N{User action}
    N -->|Continue browsing| A
    N -->|Book selected schedule| AUTH{Authenticated Passenger?}
    AUTH -->|No| LOGIN((Redirect to login))
    AUTH -->|Yes| BOOK((Proceed to booking))
```

**User actions:** search by origin/destination/date; select an approved schedule.  
**System responses:** server-side validation; return only Approved schedules/fares; label sample data; require login before booking.  
**Unresolved:** sample data scope/source `[OPEN Q-01]`.

---

## 4. Seat Selection & 10-Minute Hold

```mermaid
flowchart TD
    A[Passenger selects approved schedule] --> C[Choose coach, seat class, seat(s)]
    C --> VAL{Selection valid?}
    VAL -->|No| INV((Error: invalid seat/layout/class))
    VAL -->|Yes| LOCK[Atomically check availability]
    LOCK --> AV{Seats available?}
    AV -->|No| TAKEN((Error: seat already taken))
    AV -->|Yes| HOLD[Create hold - exactly 10 minutes]
    HOLD --> TIMER[Start expiry timer/job]
    TIMER --> PAY{Payment completed before expiry?}
    PAY -->|Yes| NEXT((Proceed to payment verification))
    PAY -->|No| EXP[Auto-release held seats]
    EXP --> EXPS((Hold expired - seats released))
```

**User actions:** pick approved schedule, coach, seat(s), fare/class.  
**System responses:** validate selection, atomically reserve seats, create 10-minute hold, auto-release on expiry, prevent double booking.  
**Unresolved:** seat layout representation, per-booking seat limits, hold implementation mechanism `[OPEN Q-11, Q-07]`.

---

## 5. Payment & Booking Confirmation

```mermaid
flowchart TD
    A[Passenger confirms held booking] --> H{Hold still active?}
    H -->|No| HE((Error: hold expired))
    H -->|Yes| INIT[Server initiates SSLCommerz Sandbox]
    INIT --> REDIR[Redirect/hand off to payment flow]
    REDIR --> RES[Provider returns result/callback]
    RES --> VS[Server verifies with SSLCommerz]
    VS --> D{Verified & amount/booking match?}
    D -->|Yes| CONF[Create confirmed booking + unique Booking ID]
    CONF --> TKT((Success: ticket available))
    D -->|No| FAIL[Mark payment failed/unverified]
    FAIL --> REL[Release hold if applicable]
    REL --> PF((Error: booking not confirmed))

    RES -->|User abandons/cancels| ABANDON[No confirmation]
    ABANDON --> REL
```

**User actions:** proceed to pay; complete or abandon Sandbox payment.  
**System responses:** initiate server-side payment, verify server-side with SSLCommerz, confirm only on verified match, assign Booking ID, release hold on failure/expiry. Frontend success alone is never trusted.  
**Unresolved:** Sandbox credentials/Live criteria `[OPEN Q-02]`; idempotency details for callbacks/retries.

---

## 6. Ticketing & QR Verification

```mermaid
flowchart TD
    A[Confirmed booking exists] --> P[Passenger requests ticket]
    P --> OWN{Own booking & confirmed?}
    OWN -->|No| DENY((403/404 error))
    OWN -->|Yes| GEN[Generate PDF ticket]
    GEN --> QR[Embed unique Booking ID + secure QR]
    QR --> DL((Success: PDF downloaded))

    O[Operator scans/submits QR] --> AUTH{Operator authorized?}
    AUTH -->|No| ODENY((403 error))
    AUTH -->|Yes| RESOLVE[Server resolves QR/Booking ID]
    RESOLVE --> V{Valid ticket & booking state?}
    V -->|Yes| OK((Ticket verified))
    V -->|No| BAD((Invalid/tampered/not found))
```

**User actions:** Passenger downloads PDF; Operator verifies QR.  
**System responses:** generate PDF with Booking ID and secure QR; server resolves and validates QR against booking state.  
**Unresolved:** QR payload/signing, online/offline verification mode, PDF template/fields `[OPEN Q-10]`.

---

## 7. Cancellation & Refund Status

```mermaid
flowchart TD
    A[Passenger opens own booking] --> EL{Booking cancellable by state/ownership?}
    EL -->|No| EN((Error: not eligible))
    EL -->|Yes| POL[Load Admin-configured policy]
    POL --> CFG{Policy configured?}
    CFG -->|No| PC((Error/unavailable: policy not configured))
    CFG -->|Yes| CALC[Evaluate window & percentage]
    CALC --> ALLOW{Cancellation allowed?}
    ALLOW -->|No| NA((Denied by configured policy))
    ALLOW -->|Yes| REQ[Record cancellation request]
    REQ --> SUP{SSLCommerz refund supported?}
    SUP -->|Yes| REF[Initiate/track refund per provider capability]
    SUP -->|No/Unknown| STAT[Record refund unavailable/pending status]
    REF --> RS((Status: cancelled/refund pending or refunded))
    STAT --> RU((Status: cancelled/refund unavailable or pending))
```

**User actions:** request cancellation; check refund status.  
**System responses:** enforce ownership/state, evaluate Admin-configured window/percentage, record outcome, map refund status to SSLCommerz capability. No fixed refund values are assumed.  
**Unresolved:** policy values and setup `[OPEN Q-06]`; SSLCommerz refund capability/status mapping `[OPEN Q-12]`.

---

## 8. Passenger Dashboard

```mermaid
flowchart TD
    A[Authenticated Passenger] --> D[Dashboard]
    D --> H[View booking history/status]
    D --> T[Download ticket PDF]
    D --> C[Request cancellation/check refund]
    D --> S[Search & book new trip]

    H --> HR{Records found?}
    HR -->|No| HE((Empty state))
    HR -->|Yes| HS((Booking list displayed))

    T --> TA{Confirmed own booking?}
    TA -->|No| TE((Error/denied))
    TA -->|Yes| TS((PDF downloaded))

    C --> CF[Cancellation/refund flow]
    S --> SF[Search/booking flow]
```

**User actions:** view history, download tickets, cancel/check refund, start new booking.  
**System responses:** return own bookings only, enforce ownership, route to ticket/cancellation/search flows.  
**Unresolved:** booking detail fields and PII exposure boundaries `[OPEN Q-13]`.

---

## 9. Operator Workflows

```mermaid
flowchart TD
    A[Authenticated Operator] --> D[Operator dashboard]
    D --> CR[Create/edit catalog resource]
    CR --> SAVE[Save as Draft]
    SAVE --> SUB[Submit for approval]
    SUB --> PEND((Status: Pending Approval))

    D --> REV[View rejected submission]
    REV --> EDIT[Edit & resubmit]
    EDIT --> PEND

    D --> AV[Manage seat availability]
    AV --> OWN{Own resource or authorized?}
    OWN -->|No| DENY((403 error))
    OWN -->|Yes| UPD[Update availability]
    UPD --> OK((Availability updated))

    D --> QRV[Verify QR ticket]
    QRV --> QRF[QR verification flow]

    D --> BD[View relevant passenger details / authorized bookings]
    BD --> SCOPE{Relevant & authorized?}
    SCOPE -->|No| SDENY((403 / redacted))
    SCOPE -->|Yes| SOK((Details shown))
```

**User actions:** create/submit catalog resources; resubmit rejected items; manage availability; verify QR; view relevant passenger details.  
**System responses:** enforce own-resource/authorized scope; move submissions through Draft/Pending/Rejected; update only permitted availability/bookings.  
**Unresolved:** authorized exception model `[OPEN Q-05]`; approved-item edit/reapproval `[OPEN Q-09]`; relevant passenger detail fields `[OPEN Q-13]`; QR mode `[OPEN Q-10]`.

---

## 10. Admin Review & Administrative Operations

```mermaid
flowchart TD
    A[Authenticated Admin] --> D[Admin dashboard]
    D --> R[Review Pending Approval submission]
    R --> DEC{Decision}
    DEC -->|Approve| APP[Set Approved]
    APP --> PUB((Public & bookable))
    DEC -->|Reject| REJ[Set Rejected]
    REJ --> RESUB((Operator may edit/resubmit))

    D --> POL[Configure cancellation/refund policy]
    POL --> PVAL{Valid config?}
    PVAL -->|No| PERR((Validation error))
    PVAL -->|Yes| PSAVE((Policy saved - no fixed values))

    D --> M[Manage users/bookings/payments/settings]
    M --> AUTHZ{Admin action permitted by defined boundary?}
    AUTHZ -->|No| DENY((403 / not supported))
    AUTHZ -->|Yes| DONE((Management action completed))
```

**User actions:** approve/reject submissions; configure policies; manage users/bookings/payments/settings.  
**System responses:** enforce Admin-only approval, persist status transitions, validate policy config, apply management boundaries.  
**Unresolved:** rejection notes and post-approval edits `[OPEN Q-09]`; admin user-management boundaries/PII retention `[OPEN Q-13]`; refund provider support `[OPEN Q-12]`.

---

## 11. Cross-Cutting Error & Recovery States

| Area | Error / edge state | System response | Open |
|---|---|---|---|
| Auth | Invalid credentials, OAuth failure, expired/invalid session | Reject request; no protected action | Q-03 |
| RBAC | Unauthorized role or ownership violation | 401/403; no data mutation | Q-05, Q-13 |
| Search/catalog | No approved result, invalid input, sample data | Empty/validation response; sample labeled | Q-01 |
| Hold | Seat taken, hold expired, duplicate submit | Atomic reject/release; no double booking | Q-07, Q-11 |
| Payment | User abandons, provider failure, verification mismatch | No confirmation; release hold as applicable | Q-02 |
| Ticket/QR | Missing/invalid QR, unauthorized verification | Deny verification; no trust in client data | Q-10 |
| Cancellation/refund | Policy missing, not allowed, provider unsupported | Explicit status; no invented refund value | Q-06, Q-12 |
| Approval | Rejected submission, unapproved booking attempt | Block public/booking use; resubmission path | Q-09 |

**Recovery principle:** fail closed for authorization, approval, payment verification, and seat allocation; expose clear status for hold/payment/refund outcomes.
