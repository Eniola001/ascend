# Development plan

## Day 1 foundation

Integrate official React starter kit, Ascend identity, responsive navigation, authentication, themes, dashboard empty states, protected module placeholders, MySQL migrations, web manifest and technical documentation. Verify backend tests, frontend types and production build. Track any local environment blockers in the implementation handoff.

## Day 2 proposal (not implemented)

Define the smallest Learning domain: programme/curriculum version structure, ownership and enrolment. Agree on mastery evidence and prerequisite semantics before migrations. Add policies, factories and tests for two independent accounts. Replace one dashboard empty state with real account-scoped data only after the underlying behaviour exists.

## Subsequent milestones

Structured lessons and deliberate practice; planning; assessments and competence evidence; projects and reviews; learner-controlled AI assistance; dedicated PWA static asset caching and installation acceptance. Avoid treating lesson completion as mastery.

## Review gates

Run framework tests, TypeScript checks, formatting/lint checks and production build. Review mobile drawer, keyboard focus, theme persistence/system changes and account switching in a browser. Verify registration, email verification, password reset and logout with a configured mail transport. Confirm MySQL version is 8 and migrations are applied without resetting existing data.

## Day 1 verification performed
- Production frontend build: passed (Vite+ / Vite 8).
- TypeScript `types:check`: passed.
- Frontend `check:fix`: passed, no lint warnings or errors.
- PHPUnit: 45 tests passed, 257 assertions (includes auth, reset, verification, settings and new foundation tests).
- Pint: passed after formatting. Git ownership required a process-local safe.directory override for the requested dirty check; a full formatting pass was also executed.
- HTTP smoke check: home and /up return 200; guest /dashboard redirects to /login.
- Local database: both starter-kit migrations applied successfully to the existing MariaDB 10.11.16 database. Exact MySQL 8 acceptance remains open.
- Composer manifest validates. Composer and npm installation audits reported no known advisories.
- Environment and backup secrets are Git ignored. No commit was created; the repository began with all files untracked, and changes remain available for review.
- Remaining manual acceptance: browser viewport/keyboard/theme checks, actual mail delivery, strict MySQL 8 verification, and the later PWA offline/install milestone.

Compatibility adjustment: the Settings redirect uses GET instead of an all-method redirect, avoiding an unsupported QUERY method in Wayfinder-generated TypeScript with the installed framework. The unused original resources/js/app.js was archived in the local backup. Optional font fallback optimisation was disabled rather than installing another dependency.
