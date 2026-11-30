# 06 — Risks and Open Questions

This is the single decision registry. Confirmed decisions from the sponsor brief are applied in `01`–`05` and are not re-opened here. Other documents reference only the IDs below.

## Constraints (facts)
- Git repository is present; this revision changed only the seven files in `docs/`. No code, package files, project initialization, or Git operation was performed.
- Sponsor brief is authoritative; strict exclusions in `02-requirements.md` apply globally.
- Stack is fixed: Next.js/TypeScript/Tailwind, Node/Express, MongoDB/Atlas, SSLCommerz Sandbox first, Vercel/Render, English only.
- No official Bangladesh Railway API is assumed; sample data must be labeled as sample.
- Development is a solo-developer effort; schedule is not yet defined `[OPEN Q-14]`.

## Open questions

| ID | Question | Why it matters | Blocks | Status |
|---|---|---|---|---|
| Q-01 | What labeled sample data should seed the demo (stations/routes/trains/coaches/seats/classes/schedules/fares) and who supplies it? | Enables browsing/testing without claiming official availability. | FR-1.3, J-1, M0-1 | Open |
| Q-02 | Who provisions SSLCommerz Sandbox credentials, and what criteria enable Live mode? | Payment and deployment readiness. | FR-4.3, W-2, M0-5, M8 | Open |
| Q-03 | Who provides Google OAuth client ID/secret and callback URLs for local and Vercel environments? | Login cannot work without configured provider. | FR-2.1, M0-2 | Open |
| Q-04 | Who owns/provisions Vercel, Render and Atlas projects and environment variables? | Deployment and observability setup. | NFR-6/10, M0-10, M7 | Open |
| Q-05 | How is the Operator "authorized" exception granted, scoped, revoked and recorded? | Prevents privilege leakage beyond own resources. | FR-3.5, FR-8.1, 03 P2/P5/P9/P10 | Open |
| Q-06 | What cancellation windows/refund percentages should Admin configure, and must policy exist before cancellation is exercised? | No fixed values may be invented; behavior depends on config. | FR-6.2, FR-7.2, W-5, M0-7 | Open |
| Q-07 | What are the numeric targets for concurrency, latency, availability, backup and recovery? | Needed to validate 10-minute hold and reliability claims. | NFR-2/4/5, M3, M7 | Open |
| Q-08 | What accessibility standard/scope applies (English-only is already confirmed)? | Defines UI acceptance and test scope. | NFR-9, M7 | Open |
| Q-09 | For approved submissions, are edits allowed, is re-approval required, and are rejection notes mandatory? | Completion of approval edge cases; statuses themselves are fixed. | FR-3.3, W-4, submission state table | Open |
| Q-10 | What QR payload, verification mode (online/offline), and PDF ticket fields/template are required? | Secure QR and PDF need concrete validation rules. | FR-5.1–5.2, FR-8.3, W-6 | Open |
| Q-11 | How are coach-specific seat layouts represented, seat choices validated, and are there per-booking seat limits? | Required for correct seat selection and hold logic. | FR-3.1, FR-4.1–4.2, W-1 | Open |
| Q-12 | Which refund operations does the available SSLCommerz Sandbox/Live account actually support, and how are status values mapped? | Refund status depends on provider support. | FR-6.2, W-5, M0-7 | Open |
| Q-13 | What can Admin do to users (create/deactivate/role change/delete), and what passenger detail fields are "relevant"/retained? | Governs P7, P11 and PII handling. | FR-7.1, FR-8.2, NFR-1/8 | Open |
| Q-14 | What are the solo-developer milestone dates, timebox and review cadence? | Roadmap currently has no dates. | 07 all milestones | Open |

## Technical risks

| Risk | Impact | Mitigation | Related |
|---|---|---|---|
| Double booking despite the 10-minute hold | Invalid tickets, trust loss | Atomic inventory/hold logic, expiry job, idempotency, concurrency tests | Q-07, Q-11 |
| Frontend-only payment success trusted accidentally | Unpaid confirmed bookings | Server-side SSLCommerz verification on every confirmation path | Q-02 |
| Refund behavior mismatches provider or policy | Incorrect status/amounts | Config-driven policy; map provider capability explicitly | Q-06, Q-12 |
| Approval bypass exposes unapproved data | Bookings on invalid fares/schedules | Enforce Approved-only gating server-side in search and booking | Q-09 |
| Sample data perceived as live official availability | Misleading product claims | Visible sample labeling; no official API integration | Q-01 |
| Operator privilege leakage | Cross-tenant/unauthorized edits | Ownership checks and documented "authorized" exception | Q-05, Q-13 |
| OAuth or payment credential misconfiguration | Login/payment outage in demo | Environment ownership and callback/credential checklist | Q-02, Q-03, Q-04 |
| QR forgery or ambiguous verification | Fraudulent ticket acceptance | Secure QR design and server-side resolution | Q-10 |
| Scope creep via excluded integrations | Wasted effort and conflicting requirements | Enforce strict exclusions in `02` at review time | — |
| Undefined NFR/accessibility targets | Unverifiable acceptance criteria | Record measurable targets before hardening milestone | Q-07, Q-08 |
| Solo-developer time pressure | Incomplete hardening | Milestone gates and explicit deferrals in `05`/`07` | Q-14 |

## Explicit assumptions to validate (not silent)
- Google Login and email/password are the only identity mechanisms; no identity-provider directory sync is assumed `[OPEN Q-03]`.
- Sandbox is the only payment mode in the MVP; Live is a later configuration change `[OPEN Q-02]`.
- Sample data is synthetic and explicitly labeled; it is never represented as official live availability `[OPEN Q-01]`.
- "Authorized" Operator access is an exception requiring definition, not a blanket Admin-equivalent grant `[OPEN Q-05]`.

## Decision log
Sponsor brief decisions were applied directly in this revision. Future closures should be recorded here.

| Date | Question | Decision | Decided by | Impacted docs |
|---|---|---|---|---|
| — | — | — | — | — |
