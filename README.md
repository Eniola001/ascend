# Ascend

**Your journey to mastery.** A multi-user learning workspace for professional Full-Stack Software Engineering and AI Engineering. Day 1 establishes identity, authentication, a responsive shell and honest empty states. Educational modules are intentionally deferred.

## Stack

Laravel 13 / PHP 8.3+, React 19, TypeScript, Inertia 3, Tailwind CSS 4, shadcn/ui, MySQL 8 and Vite (the official kit currently uses Vite+). Backend authentication uses Laravel Fortify. The official React starter kit was integrated from commit `528c23be248f19a316048a1f8fbe3f74d6c73807`.

## Local setup

Requirements: PHP with PDO MySQL and SQLite, Composer, Node 24 and npm, MySQL 8. On Windows use `npm.cmd` if PowerShell blocks npm.ps1.

```sh
composer install
npm.cmd ci --ignore-scripts
```

For a new checkout copy `.env.example` to `.env` and run `php artisan key:generate`. Preserve an existing environment and key. Set `APP_NAME=Ascend`, `APP_URL=http://localhost:8000`, and `VITE_APP_NAME="${APP_NAME}"`. Never commit `.env`.

Create a dedicated MySQL database (the existing local environment uses `ascend_db`):

```sql
CREATE DATABASE ascend CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Set `DB_CONNECTION=mysql`, `DB_HOST=127.0.0.1`, `DB_PORT=3306`, `DB_DATABASE=ascend` (or your existing database), and your own `DB_USERNAME` / `DB_PASSWORD`. Use a dedicated least-privileged database account. Then:

```sh
php artisan migrate
npm.cmd run build
php artisan serve
```

For development run `npm.cmd run dev` alongside `php artisan serve`, or `composer run dev`. Set `MAIL_MAILER=log` locally; verification and password reset URLs appear in `storage/logs/laravel.log`. Configure a real mail transport and HTTPS for deployment. Register independent accounts at `/register`; verify email before entering `/dashboard`.

## Verification and workflow

```sh
npm.cmd run types:check
npm.cmd run check
npm.cmd run build
php artisan test --compact
php vendor/bin/pint --dirty --format agent
```

Tests use isolated in-memory SQLite, never your MySQL learner data. Build first because rendered page tests inspect the Vite manifest. Commit source and both lockfiles; exclude generated assets and credentials. See `docs/ARCHITECTURE.md`, `docs/PRODUCT_REQUIREMENTS.md` and `docs/DEVELOPMENT_PLAN.md`.

## PWA preparation

A web manifest and Ascend SVG icon are linked from the document. `vite-plugin-pwa` was evaluated, but service worker generation/registration is deferred to the dedicated PWA task to preserve the official kit's current Vite+/Inertia build. There is no offline support or installation acceptance claim. Future caching must be limited to public static assets and must never cache authenticated HTML, Inertia responses or auth endpoints. See the architecture decision.

## Existing work

The pre-integration skeleton is retained outside the project in `C:\laragon\ascend-day1-archives\.ascend-backup`; Environment credentials and `.git` were preserved; APP_NAME was updated to Ascend, with the original environment backed up in that external archive. No Day 2 educational engine or fake learner records are included.


