# 03 — User Roles

## Status
Role set is confirmed by the sponsor brief: **Admin, Operator, Passenger**, plus unauthenticated **Guest** with read-only browsing. Permissions below are derived from that brief; ambiguous edges are tagged `[OPEN Q-nn]`.

## Role definitions

| Role | Scope |
|---|---|
| Guest | Search trains and view schedules only. Must log in to book. |
| Passenger | Register/login, search, select coach/seats, book and pay, view history, download PDF/QR ticket, request cancellation, check refund status. |
| Operator | Create and submit trains, coaches, coach-specific seat layouts, seat classes, schedules and fare proposals; manage seat availability and authorized bookings; view relevant passenger details; verify QR tickets. Own resources only unless authorized `[OPEN Q-05]`. |
| Admin | Manage users, bookings, payments, system settings, cancellation/refund policies; review and approve/reject Operator submissions. |

## Permission matrix

Legend: ✅ allowed · ❌ denied · ⚠️ restricted/needs decision · *own* = owned by the user/Operator.

| Permission | Guest | Passenger | Operator | Admin |
|---|---|---|---|---|
| P1 Search trains / view schedules | ✅ | ✅ | ✅ | ✅ |
| P2 Book and pay | ❌ | ✅ | ⚠️ authorized bookings only `[Q-05]` | ❌ |
| P3 View own booking history / tickets | ❌ | ✅ *own* | ⚠️ own/authorized `[Q-05]` | ⚠️ via management `[Q-13]` |
| P4 Request cancellation / check refund status | ❌ | ✅ *own* | ⚠️ authorized `[Q-05]` | ✅ manage |
| P5 Create/submit catalog resources | ❌ | ❌ | ✅ *own* | ❌ review only `[Q-09]` |
| P6 Approve/reject submissions | ❌ | ❌ | ❌ | ✅ |
| P7 Manage users | ❌ | ❌ | ❌ | ✅ boundaries `[Q-13]` |
| P8 Manage settings / cancellation / refund policy | ❌ | ❌ | ❌ | ✅ values `[Q-06]` |
| P9 Manage bookings / payments | ❌ | ❌ | ⚠️ authorized `[Q-05]` | ✅ |
| P10 Manage seat availability | ❌ | ❌ | ✅ *own* | ⚠️ oversight `[Q-05, Q-13]` |
| P11 View relevant passenger details | ❌ | own only via P3 | ✅ relevant | ✅ via management `[Q-13]` |
| P12 Verify QR tickets | ❌ | ❌ | ✅ | ⚠️ if required `[Q-10]` |
| P13 Download PDF ticket | ❌ | ✅ *own* | ⚠️ authorized `[Q-05]` | ⚠️ via management `[Q-13]` |

## Governing rules
- **Guest is read-only**: browsing does not grant checkout capability.
- **Approval gate**: only Approved schedules/fares are public and bookable; Admin alone changes submission status `[Q-09]`.
- **Ownership**: Passenger scope is own bookings; Operator scope is own resources unless an authorized exception applies `[Q-05]`.
- **Least privilege**: deny by default; enforce with protected APIs, RBAC and ownership checks.
- **No email verification and no notification roles/actions**; identity providers are login mechanisms only.
- Admin "management" is not passenger checkout; P2 remains Passenger/authorized-Operator only.

## Open decisions affecting this document
- Authorized Operator exception semantics `[OPEN Q-05]`.
- Admin user-management and passenger-detail boundaries `[OPEN Q-13]`.
- Approval edge cases and QR verification scope `[OPEN Q-09, Q-10]`.
