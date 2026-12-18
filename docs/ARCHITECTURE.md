# Architecture

## Decisions

1. Keep one Laravel monolith and the official React starter kit, integrated into the existing skeleton with explicit permission and a local backup. Preserve environment secrets and existing database data.
2. Laravel routes and Fortify own authentication, session security, validation and email verification. Inertia 3 supplies React page props; Wayfinder generates typed route helpers. Multiple accounts share no learner records; future domain queries must always scope data to the authenticated user.
3. Use the starter kit's collapsible sidebar, mobile Sheet drawer, Radix/shadcn components, user menu and cookie/localStorage appearance preference. Initial document script resolves system appearance before rendering. Semantic CSS tokens live in `resources/css/app.css`. New shared page headings, statistics, theme controls and empty states live in `resources/js/components`.
4. Dashboard sections show absence of data, not manufactured progress. Future controllers should provide typed, account-scoped aggregate props and replace the empty-state presentation. Do not add domain tables until behaviour is defined.
5. Keep MySQL 8 for application storage and SQLite memory for fast isolated tests. Retain normal Laravel controllers, requests, models, policies and migrations.
6. Retain the official kit's Vite+ configuration and Inertia Vite integration. Avoid an additional PWA build plugin during this foundation milestone. A static web manifest establishes identity only; no service worker is registered. Evaluated integration: https://github.com/vite-pwa/vite-plugin-pwa . Its default navigation fallback assumes a static HTML app; a future integration must explicitly disable navigation fallbacks and authenticated runtime caching, test logout/account switching, and define an update strategy. Offline support and raster install icons remain deferred.
7. Starter-kit optional two-factor and passkey support remains intact to preserve upstream behaviour; no custom auth implementation or permissions package was added.

## Domain boundaries

Use normal Laravel directories, with subnamespaces such as `App/Http/Controllers/Learning` only when concrete behaviour exists. Frontend pages follow corresponding lowercase feature directories. Do not create placeholder service classes.

| Area       | Future ownership                                                    |
| ---------- | ------------------------------------------------------------------- |
| Learning   | Programmes, curriculum versions, prerequisites, lessons, enrolments |
| Planning   | Study schedules, tasks, study history                               |
| Assessment | Exercises, exams, gates, reviews and evidence                       |
| Skills     | Competence definitions and demonstrated mastery                     |
| Projects   | Milestones, submissions, capstones, technical defence               |
| AI         | Mentor interactions and learner-approved recommendations            |

Cross-domain behaviour should remain explicit within the monolith. Introduce transactions, policies, jobs and services only for real use cases. Redis, microservices and a separate Python backend are unnecessary for Day 1.

## Security and operations

Keep `.env` ignored; configure HTTPS, mail and database credentials per environment. Never place secrets in Inertia props. Fortify provides validation, password hashing, throttling and session authentication. All learning placeholders require auth and verified email. User data isolation tests are required when learner-owned domain records arrive. No authenticated response is cached by a service worker.

## Local database finding

The existing mysql connection is MariaDB 10.11.16, not MySQL 8. Migrations work against that existing database. Strict MySQL 8 verification remains outstanding; configure a separate MySQL 8 instance and rerun migrations/tests there before claiming exact database-stack acceptance. Do not replace or reset the user's existing database server.
