# Tech Stack — Railway Ticket Booking System

## Status
This document records the **confirmed technologies** provided for the project and separates them from **undecided** decisions. It does not assume additional tools, libraries, or services.

## Confirmed Technologies

### Frontend
| Technology | Role in this project |
|---|---|
| **Next.js** | React-based application framework for the web UI, routing, rendering, and frontend application structure for Guest, Passenger, Operator, and Admin interfaces. |
| **TypeScript** | Typed language for frontend code to improve correctness, maintainability, and safer refactoring across UI and client-side logic. |

### Styling & UI
| Technology | Role in this project |
|---|---|
| **Tailwind CSS** | Utility-first CSS framework for consistent, responsive styling of pages, forms, dashboards, and ticket/booking views. |
| **shadcn/ui** | Reusable UI component foundation built for React/Tailwind, used to compose accessible, consistent interface elements such as forms, dialogs, tables, and status displays. |

### Backend
| Technology | Role in this project |
|---|---|
| **Node.js** | JavaScript runtime for executing the backend application and handling API requests, business logic, and integrations. |
| **Express.js** | Web framework for building REST/API endpoints, middleware, RBAC enforcement, validation, and request/response handling. |
| **JavaScript** | Primary backend implementation language for server-side application logic as confirmed. |

### Database
| Technology | Role in this project |
|---|---|
| **MongoDB Atlas** | Managed MongoDB cloud database for persisting users, roles, catalog data, submissions, holds, bookings, payments, tickets, and policy/configuration data. |

### Deployment
| Technology | Role in this project |
|---|---|
| **Vercel** | Confirmed deployment platform for hosting the application. The exact scope (frontend only vs. full-stack deployment) is not specified and is listed as undecided below. |

## Undecided / Missing Decisions

The following important decisions are **not confirmed** by the provided stack and should be decided before implementation:

| Area | Why it matters | Status |
|---|---|---|
| **API deployment target/scope** | Only Vercel is confirmed. Whether Express.js runs on Vercel, a separate Node host, or another platform affects routing, long-running jobs, hold expiry, and SSLCommerz callbacks. | Undecided |
| **Backend language strategy** | Frontend uses TypeScript; backend is confirmed as JavaScript. Whether backend also adopts TypeScript is not confirmed. | Undecided |
| **MongoDB access layer/ODM** | Schema modeling, validation, transactions/atomic updates, and migrations need a confirmed approach. | Undecided |
| **Authentication/session implementation** | Email/password + Google Login and secure sessions are required by the blueprint, but specific auth libraries/token strategy are not confirmed. | Undecided |
| **Payment integration SDK/approach** | SSLCommerz Sandbox/server-side verification is required by the blueprint; implementation package/adapter approach is not confirmed. | Undecided |
| **PDF generation & QR library** | PDF tickets with secure QR are required; generation/signing libraries are not confirmed. | Undecided |
| **State management/data fetching** | Client/server data flow, caching, and mutation patterns for dashboards and booking flows are not confirmed. | Undecided |
| **Testing framework/strategy** | Unit, integration, and concurrency/hold tests are needed for production-minded quality; tools are not confirmed. | Undecided |
| **Logging/monitoring/error tracking** | Observability is required by the blueprint; specific tools are not confirmed. | Undecided |
| **CI/CD & environment management** | Build, test, deployment automation, and secret/env handling across environments are not confirmed. | Undecided |

## Notes
- This file reflects only technologies explicitly confirmed in the request. Existing blueprint documents may mention additional deployment details; any conflict should be resolved by sponsor decision and then reflected consistently across docs.
- No packages, configuration, or application code were created or modified.
