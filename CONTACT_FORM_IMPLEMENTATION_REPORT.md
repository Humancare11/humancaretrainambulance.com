# Contact Form Backend Integration & Admin Dashboard — Implementation Report

**Date:** 20 November 2026  
**Project:** `humancaretrainambulance.com/`  
**Scope:** Contact enquiry storage, authenticated SMTP notification, and protected admin enquiry management. Payment code and configuration were excluded and remain untouched.

## 1. Outcome and Root Cause

The prior contact endpoint did not store enquiries. It validated fields, ran spam/rate checks, then called PHP `mail()`. A successful `mail()` return only meant the local mail transport accepted the message; it did not confirm recipient delivery or database persistence. It also returned HTTP 200 without storing data for honeypot/too-fast submissions and repeat payloads inside its duplicate-suppression window. Those branches explain how a request could look successful without a saved enquiry. The exact branch hit in the user’s original request cannot be established without its request/log evidence.

The new endpoint writes an enquiry row first. It returns HTTP 201 with `success: true` only after a successful database insert and readback. If SMTP fails after that, the record is retained and the response reports `email_status: "failed"`. If storage fails, it returns a generic HTTP 503 with `success: false`.

**Current environment blocker:** A read-only connection check against the configured local MySQL server failed authentication with error 1045. No credentials were printed. A synthetic valid-shaped local request returned HTTP 503 before insertion or email. Therefore database persistence and the full workflow are implemented in code, but cannot be marked operationally verified until valid database access is configured.

## 2. Files Created

- `.env.example` — placeholder-only DB, CORS, and SMTP configuration template.
- `backend/composer.json`, `backend/composer.lock` — locked PHPMailer dependency (`phpmailer/phpmailer` v6.12.0).
- `backend/database/migrations/2026_11_20_002_contact_enquiries.sql` — additive enquiry table migration.
- `backend/models/ContactEnquiry.php` — PDO operations for insert, lookup, pagination/search, updates, email status, and dashboard counts.
- `backend/services/ContactMailer.php` — PHPMailer SMTP delivery with TLS/SSL, authenticated sender, HTML/text bodies, and customer Reply-To.
- `backend/services/.htaccess` — denies direct HTTP access to the internal service code.
- `src/admin/pages/AdminContactEnquiries.jsx` — authenticated enquiry list and detail/edit interface.
- `CONTACT_FORM_IMPLEMENTATION_REPORT.md` — this report.

Composer’s local `backend/vendor/` installation is ignored by Git and is not a deliverable source directory; deploy with Composer using the committed lockfile.

## 3. Files Modified

- `.htaccess` — routes new admin API paths and blocks direct access to backend service code.
- `backend/.gitignore` — ignores Composer vendor files.
- `backend/.htaccess` — routes the new admin API paths and protects Composer/service internals.
- `backend/README.md` — documents migration, Composer, SMTP, CORS, and admin setup.
- `backend/database/schema.sql` — includes the enquiry table for fresh databases.
- `backend/routes/contact.php` — validates, restricts CORS, rate-limits, stores first, then reports SMTP status.
- `backend/routes/admin-api.php` — authenticated list/detail/update endpoints and admin summary counts.
- `src/components/ContactSection.jsx` — requires a stored-enquiry response before success/reset; provides accessible names and reports email status.
- `src/admin/AdminRoutes.jsx` — registers the protected module.
- `src/admin/admin.css` — styles filters, table overflow, pagination, and responsive details dialog.
- `src/admin/components/AdminLayout.jsx` — adds Contact Enquiries navigation and page title.
- `src/admin/pages/AdminDashboard.jsx` — adds total/new/in-progress/resolved enquiry summary cards.

No payment-related file was modified.

## 4. API Contract

### Public form

`POST /backend/api/contact` with `Content-Type: application/json`:

```json
{
  "name": "Customer name",
  "email": "customer@example.com",
  "number": "+919876543210",
  "service": "train-ambulance",
  "message": "Enquiry details",
  "website": "",
  "started_at": 0
}
```

Accepted `service` values are `train-ambulance`, `emergency`, `air-ambulance`, `medical-evacuation`, and `other`. The endpoint accepts `OPTIONS` and restricts cross-origin requests to exact `CORS_ORIGINS` values. Same-origin requests are handled without requiring a CORS allowlist entry.

Stored response (SMTP sent):

```json
{
  "success": true,
  "message": "Thank you. Your enquiry has been saved and our team has been notified.",
  "data": { "enquiry_id": 123, "stored": true, "email_status": "sent" }
}
```

When storage succeeds but SMTP fails, the endpoint still confirms storage and returns `data.email_status: "failed"` with a message explaining that notification was not sent. Validation returns 422, malformed JSON 400, oversized body 413, rate limit 429, disallowed origin 403, and database/storage failure 503.

### Protected admin API

- `GET /backend/api/admin/contact-enquiries?page=1&per_page=20&status=all&search=&sort=newest`
- `GET /backend/api/admin/contact-enquiries/{id}`
- `PUT /backend/api/admin/contact-enquiries/{id}` with JSON `{ "status": "in_progress", "admin_notes": "Follow-up details" }`

These routes use the existing admin session check; the update route also requires the existing CSRF token. The listing supports search over name/email/phone, status filters, newest/oldest ordering, and pagination. Detail data includes message, email status, submission time, and notes. Enquiries are not exposed through the public blog API.

## 5. Database Structure

`contact_enquiries` stores:

| Column                     | Type / purpose                                             |
| -------------------------- | ---------------------------------------------------------- |
| `id`                       | Unsigned auto-increment BIGINT primary key                 |
| `name`                     | VARCHAR(100)                                               |
| `email`                    | VARCHAR(150)                                               |
| `phone`                    | VARCHAR(20)                                                |
| `service`                  | VARCHAR(40), restricted by server validation               |
| `message`                  | TEXT, maximum 2,000 characters at API boundary             |
| `status`                   | `new`, `contacted`, `in_progress`, `resolved`, or `closed` |
| `email_status`             | `pending`, `sent`, or `failed`                             |
| `admin_notes`              | Nullable TEXT; displayed as escaped React text             |
| `created_at`, `updated_at` | DATETIME timestamps                                        |

Indexes support status/date ordering and email/phone lookup. Apply the additive migration to existing databases after backup. Fresh installs get the table from `backend/database/schema.sql`. **The migration was not applied** because local DB authentication failed; no database schema or records were changed in this session.

## 6. SMTP Setup Requirements

Set the following in the server-side root `.env` or process environment:

- `SMTP_HOST` — mailbox provider’s SMTP server.
- `SMTP_PORT` — normally 587 for STARTTLS or the provider’s SSL port.
- `SMTP_ENCRYPTION` — `tls` or `ssl`.
- `SMTP_USERNAME=webdev@humancareworldwide.com`.
- `SMTP_PASSWORD` — mailbox/app password; never commit or expose it.
- `SMTP_FROM_EMAIL=webdev@humancareworldwide.com` and `SMTP_FROM_NAME=Humancare Train Ambulance`.
- `CONTACT_MAIL_TO=ops@humancareworldwide.com`.
- `CORS_ORIGINS` — comma-separated exact frontend origins if frontend and API are cross-origin.

The authenticated SMTP username and From address are required to match. The customer email is the Reply-To only. PHP needs PDO MySQL, OpenSSL, and mbstring. Install the locked package from `backend/` using `composer install --no-dev --prefer-dist --optimize-autoloader`.

The current environment has no SMTP configuration keys/credentials available to this integration, so no real message was sent and mailbox receipt is unverified. Do not report email delivery as complete until a staging message is confirmed in the recipient mailbox.

## 7. Admin Module

The existing React admin login, `AuthProvider`, `ProtectedRoute`, and layout are reused. The new sidebar link opens `/admin/contact-enquiries`. The module provides a newest-first table, date sort control, status filter, name/email/phone search, pagination, full-detail dialog, email notification status, status updates, and internal notes. Dashboard cards show total, new, in-progress, and resolved counts. Output is rendered as React text; no enquiry HTML is injected.

## 8. Verification Results

| Check                                               | Result                                                                                                                                                                                                         |
| --------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run lint`                                      | Passed (exit 0).                                                                                                                                                                                               |
| Vite client production build                        | Passed to a fresh temporary directory; 1,893 modules transformed. It emitted the existing manual-chunk warning `Generated an empty chunk: "vendor-react"`; no code change was made for that unrelated warning. |
| PHP syntax                                          | Passed for backend PHP files, including new endpoint/model/mailer/admin code and installed PHPMailer files, using XAMPP PHP 8.0.30.                                                                            |
| Composer validation                                 | `backend/composer.json` valid; Composer emitted only a missing-license metadata warning. The install reported no security advisories for the resolved PHPMailer version.                                       |
| Contact invalid-field request                       | Local PHP server returned HTTP 422 with field errors; no database write path reached.                                                                                                                          |
| Contact CORS preflight                              | Local OPTIONS returned HTTP 204 with POST/OPTIONS and Content-Type allowances.                                                                                                                                 |
| Valid-shaped synthetic contact request              | Returned HTTP 503 because local MySQL rejected the configured login (1045); storage was not reached, no email was attempted, and the response contained no secret values.                                      |
| Unauthenticated admin list request                  | Returned HTTP 401 Unauthorized. The temporary PHP test server logged a local session-directory permission warning; no admin data was returned.                                                                 |
| Database migration and CRUD persistence             | Not verified or applied; DB login failed.                                                                                                                                                                      |
| SMTP authentication, send, and mailbox receipt      | Not verified; SMTP host/password and mailbox access were unavailable.                                                                                                                                          |
| Admin login, enquiry list/detail/update persistence | Not end-to-end tested; requires the DB migration and valid DB credentials.                                                                                                                                     |
| Browser viewport/visual interaction                 | Not run; build/lint are not a browser session.                                                                                                                                                                 |
| Live deployment/API rewrite behavior                | Not tested; no deployment performed.                                                                                                                                                                           |

## 9. Pending Before End-to-End Acceptance

1. Configure valid least-privilege MySQL credentials for the intended existing database; the current local login returns 1045.
2. Apply `backend/database/migrations/2026_11_20_002_contact_enquiries.sql` to that database (after backup), then verify the table exists.
3. Configure the real SMTP host, port, encryption mode, and mailbox/app password in protected server environment configuration.
4. Run Composer install on the target backend host and confirm PHP OpenSSL/PDO MySQL/mbstring are enabled.
5. Verify `CORS_ORIGINS` matches the deployed frontend origin if requests are cross-origin.
6. In staging, submit a synthetic enquiry and verify row, email contents/recipient/Reply-To, admin list/detail/status/notes persistence, unauthorized access denial, SMTP-failure retention, DB-failure response, and existing site behavior.

No live deployment, real enquiry, real email, admin content change, payment test, or payment modification was performed. The software implementation is present, but the full workflow remains pending DB credentials/migration and SMTP mailbox configuration and must not be described as end-to-end verified yet.

## 10. Complete Contact Workflow Verification (20 November 2026)

This follow-up distinguishes code present from configuration and workflow evidence. No source, payment, database, or live hosting configuration was changed during verification. The only file updated for this follow-up is this report.

### Database

- The root `.env` contains non-empty `DB_HOST`, `DB_NAME`, `DB_USER`, and `DB_PASSWORD` settings. Secret values were not displayed or copied into this report. The application loader reads the project root `.env` after the backend-level files; no backend `.env` file is present.
- The local XAMPP `mysqld` process is running and local TCP port 3306 accepts connections.
- A connection attempt through `backend/config/database.php` fails with MySQL error code **1045 (access denied)**. Application logging intentionally omits connection details and the exception presented to callers is generic. This confirms the supplied user/password/host authorization tuple is rejected; without administrative access to MySQL grants or the correct values, it does not establish which individual field is wrong.
- Required supplied/verified values: `DB_HOST`, `DB_NAME`, `DB_USER`, and `DB_PASSWORD`, plus confirmation that this MySQL account is granted access to that database from the configured host. Do not send the password in chat; configure it in the protected server environment or local ignored `.env` file.
- Because authentication failed, no backup was created and migration `backend/database/migrations/2026_11_20_002_contact_enquiries.sql` was not applied. Existing tables/records were not touched. Table existence and CRUD/listing remain unverified.

### SMTP

- No `SMTP_HOST`, `SMTP_PORT`, `SMTP_ENCRYPTION`, `SMTP_USERNAME`, or `SMTP_PASSWORD` is configured in the loaded environment. Existing `MAIL_TO`/`MAIL_FROM` values are not authenticated SMTP settings.
- A public DNS MX lookup for `humancareworldwide.com` returned Google mail exchangers, which indicates Google Workspace/Gmail receives mail for the domain. This does not by itself prove that `webdev@humancareworldwide.com` is an active Google Workspace mailbox or that it is permitted to submit SMTP mail.
- If the mailbox administrator confirms Google Workspace is the sending provider, Google documents `smtp.gmail.com`, authenticated SMTP, port 587 with TLS/STARTTLS (or 465 with SSL). The exact account authentication method and permission still require mailbox/admin confirmation. Password-based PHPMailer configuration may require an account app password where enabled; Google advises using Sign in with Google where supported. Sources: [Google outgoing mail settings](https://support.google.com/mail/answer/7104828?hl=en-3) and [Google app passwords](https://support.google.com/mail/answer/185833?hl=en).
- The necessary configured values are `SMTP_HOST`, `SMTP_PORT`, `SMTP_ENCRYPTION`, `SMTP_USERNAME` (the requested sender mailbox), and `SMTP_PASSWORD` (or a compatible supported authentication setup). Recipient and sender defaults are already the requested addresses in the mailer. No SMTP connection was attempted and no email was sent. A clearly identified test message remains pending until mailbox configuration is supplied and its test send is explicitly approved.

### Contact API and Admin API

- Through the running local Vite-to-XAMPP-PHP development proxy, a malformed contact submission returned **HTTP 422**. This confirms the invalid-input response path.
- An unauthenticated request to `/backend/api/admin/contact-enquiries` returned **HTTP 401**, confirming the API rejects unauthenticated access in this test.
- A valid submission was not attempted because database authentication is known to fail. Consequently HTTP 201-after-storage, insertion/readback, email send/recipient/sender/Reply-To, SMTP-failure retention, duplicate suppression, spam behavior, search/filter/detail, status/note persistence, and dashboard counts are **not end-to-end verified**. No real enquiry was created.
- The contact form was not exercised through an interactive browser; the local verification was HTTP-level only. CSRF-protected update operations were not attempted.

### Deployment and Composer

- XAMPP Apache reports version 2.4.58 and has `rewrite_module`, `headers_module`, and `php_module` loaded. `httpd -t` reports **Syntax OK**, but also warns that its configured DocumentRoot points to a nonexistent `C:/Users/HUMANCARE/OneDrive/Desktop/Mahek/TAM-test/humancaretrainambulance.com/frontend/dist`. Therefore the running Apache configuration is not serving this project checkout, and the three production rewrite endpoints have not been exercised through Apache. No Apache configuration or deployment was changed.
- XAMPP PHP has `pdo_mysql`, `openssl`, and `mbstring` enabled. The Composer CLI is not available on PATH, so `composer check-platform-reqs` could not be run in this session. The earlier implementation report records that Composer validation/install succeeded locally and no advisory was reported; deployment-host Composer install remains unverified.

### Acceptance Status

| Requirement                                 | Status                                                            |
| ------------------------------------------- | ----------------------------------------------------------------- |
| Database service available                  | Verified locally (process running; port 3306 reachable)           |
| Application DB authentication               | Failed: MySQL 1045                                                |
| Backup and migration                        | Not performed; waiting for valid authorized access                |
| Contact table and CRUD/listing              | Not verified                                                      |
| SMTP provider identification                | MX indicates Google Workspace; sending mailbox/auth not confirmed |
| SMTP connection and actual delivery         | Not configured or tested; no message sent                         |
| Invalid contact validation                  | Verified HTTP 422                                                 |
| Successful persisted form submission        | Not tested; DB blocked                                            |
| Unauthenticated admin API denial            | Verified HTTP 401                                                 |
| Admin dashboard persistence and CSRF update | Not tested                                                        |
| Apache syntax/modules                       | Syntax OK; required modules loaded                                |
| Project served by active Apache             | No; configured DocumentRoot is missing and points elsewhere       |
| Production URL rewrites                     | Not tested via Apache                                             |
| Payment functionality                       | Excluded and untouched                                            |

**Remaining inputs/blockers:** provide the authorized database connection tuple through protected configuration (without sharing its password in chat); confirm the mailbox is a Google Workspace sending mailbox and provide its SMTP authentication secret through protected configuration; then explicitly approve sending one labeled test enquiry email. The target deployment DocumentRoot/hosting layout must also be identified before live Apache rewrite validation. Until these are resolved, the implementation is not fully operationally verified.

## 11. Local XAMPP Test Stage (20 November 2026)

### Local environment configuration

- Inspected the existing root `.env` before updating it. `DB_NAME`, `DB_USER`, and `DB_PASSWORD` were already populated; their values were preserved and not printed. The existing `DB_HOST` was already `localhost`.
- Updated only these local settings in the ignored root `.env`: `APP_ENV=development`, `APP_TIMEZONE=Asia/Kolkata`, `DB_HOST=localhost`, `CORS_ORIGINS=http://localhost:5173`, and `TRUST_PROXY=false`. No SMTP settings were added. `.env` remains ignored by Git. `.env.example` continues to contain placeholders.
- `backend/config/database.php` loads the project root `.env` from `backend/config/../../.env`; it then considers a backend-level `.env` only if present. No backend `.env` exists. `.env.local` contains the separate Vite setting and does not replace backend DB configuration.

### XAMPP and local API checks

- XAMPP `mysqld`, Apache, PHP built-in backend, and the Vite frontend processes are running. MySQL port 3306 is reachable. XAMPP PHP has the required `pdo_mysql`, `openssl`, and `mbstring` extensions.
- `http://127.0.0.1:5173/` returned HTTP 200. The Vite proxy reaches the PHP backend: a GET to the POST-only contact endpoint returned HTTP 405, and malformed JSON form input returned HTTP 422. An unauthenticated request to `/backend/api/admin/contact-enquiries` returned HTTP 401.
- With the project `.env` loaded by the actual application configuration, PDO still fails with **MySQL error 1045**. This is an authentication/authorization denial, not a connection-refused or missing-PDO-extension failure. MySQL 1045 alone cannot distinguish a wrong password from a missing user or a user/grant that does not permit this connection host. Since authenticated SQL access is unavailable, the local database name, existing tables, account existence/host grant, and privileges could not be verified. No MySQL users or databases were changed.

### Backup, migration, and acceptance

- No backup was made because the configured account cannot authenticate and the intended database has not been confirmed. No migration was run, and no database or table was created or changed.
- No valid contact submission was sent. There is no verified stored synthetic enquiry or valid enquiry ID. No email was sent. Admin listing, detail, search/filter, status/note updates, and dashboard count persistence were not tested because they depend on DB access. The prior 401 confirms only unauthenticated API denial.
- Local workflow acceptance criteria are **not met**. Do not mark the form-to-MySQL-to-admin workflow complete until a valid synthetic enquiry is persisted and then verified in the admin dashboard.

### Remaining local inputs

1. Confirm the intended local database name and MySQL username (these were not included in the request attachment), and ensure the password in the ignored root `.env` is the intended local XAMPP credential rather than a hosting credential. Do not send the password in chat.
2. If the intended local database/user do not exist, provide or identify the authorized local dump/database and MySQL administrative access. We can inspect and back up the existing database before any migration; we must not invent a blank database or reset accounts.
3. After an authorized account can connect, inspect tables, create and verify a backup, check for `contact_enquiries`, apply the migration only if needed, and run CRUD/listing and synthetic form/admin tests.
4. SMTP remains intentionally unconfigured and deferred, per the local test instructions. Email delivery is pending a later stage.

Production configuration/deployment and all PayU/payment code remain out of scope and untouched.

## 12. Local Admin Login Network Error Investigation (20 November 2026)

### Findings and root cause

- The login form in `src/admin/pages/AdminLogin.jsx` calls `login(email.trim(), password)` from `src/admin/context/AuthContext.jsx`. That function POSTs JSON with `credentials: 'include'` to **`/backend/api/admin/login`**. Vite forwards `/backend/api` to the PHP built-in server configured by `VITE_BACKEND_ORIGIN` in the local Vite environment.
- The login page’s generic network message is shown for any thrown exception from `login`. `AuthContext.login` parses the HTTP body as JSON. Before the fix, PHP emitted `session_start()` warnings before the JSON because XAMPP’s PHP default session directory `C:\xampp\tmp` denied writes to the local server process. The resulting body was not valid JSON, so parsing threw and the UI treated it as a network failure.
- A valid-shaped login request then encounters a separate existing blocker: `AuthController::login` checks the login rate limiter using MySQL before looking up/verifying the account. The configured local database connection still fails with MySQL **1045**, so the API correctly fails closed with HTTP 503 (“Login is temporarily unavailable”). This prevents testing valid or invalid account credentials and prevents an authenticated dashboard session.

### Change made

- Updated `scripts/dev-router.php` to select/create a user-writable session folder beneath the OS user temp directory for the PHP built-in server, before any API handler starts a session. It returns a clean JSON 503 if that local folder cannot be used. Production Apache/session configuration and authentication behavior are unchanged.
- Restarted the local PHP backend through the updated router. No login UI, credential, password hash, database, production configuration, or payment file was changed.

### Verification performed

| Check                                                                          | Result                                                                                                                                          |
| ------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| PHP syntax for `scripts/dev-router.php`                                        | Passed                                                                                                                                          |
| Local Vite page                                                                | HTTP 200                                                                                                                                        |
| Local PHP admin session check via Vite proxy                                   | HTTP 401 JSON; no PHP warning text                                                                                                              |
| Anonymous PHP session cookie                                                   | Issued and retained across two requests; no authenticated identity established                                                                  |
| Missing-field login request                                                    | HTTP 401 JSON validation response; no session write warning                                                                                     |
| Valid-shaped login request with synthetic invalid account                      | HTTP 503 JSON “Login is temporarily unavailable”; no PHP warning text; no account lookup possible because DB-backed rate limiter cannot connect |
| Direct application DB connectivity                                             | Still fails with MySQL 1045; logs only sanitized code                                                                                           |
| Protected contact-enquiry API without authentication                           | HTTP 401                                                                                                                                        |
| Valid existing admin login, authenticated session, contact-enquiry page access | Not verified; blocked by DB 1045 and unavailable admin credential verification                                                                  |
| Browser console/UI interaction                                                 | Not inspected; in-app browser connection was unavailable in this session. HTTP-level requests were tested through the running Vite proxy.       |

The immediate malformed-response cause of the generic network error is fixed for the local PHP dev router. The full login is **not verified or complete** until the intended local MySQL account can connect and valid existing admin credentials are tested. No admin account or password was created/reset. Payment functionality remains untouched.

## 13. Separate Local `tam_blog_local` Environment (21 November 2026)

### Environment audit and configuration

- Before this stage, root `.env` named database `u635826351_train_db` while `DB_HOST` was `localhost`; the app connection failed with MySQL 1045. The configured username also had a hosting-style prefix. It was not a successful connection, and those credentials were not used for the local test database.
- The local XAMPP phpMyAdmin configuration uses an existing local account. Its identity and password were not printed. Using that account, a read-only connection verified `tam_blog_local` exists and contains the expected existing tables. The project root `.env` now uses that same local XAMPP account, `DB_HOST=localhost`, and `DB_NAME=tam_blog_local`; `APP_ENV=development`, `APP_TIMEZONE=Asia/Kolkata`, `CORS_ORIGINS=http://localhost:5173`, and `TRUST_PROXY=false` are set. SMTP variables remain absent. Root `.env` is Git-ignored. `.env.example` remains placeholder-only.
- The backend loads the root `.env`; `Admin`, `Blog`, `Category`, `RateLimiter`, and `ContactEnquiry` use the shared `getDatabaseConnection()` implementation. The application PDO connection now succeeds and `SELECT DATABASE()` reports `tam_blog_local`.

### Existing schema and backup

- Before migration, `tam_blog_local` contained `admins`, `blogs`, `categories`, and `request_attempts`; `contact_enquiries` was missing. Existing column definitions and indexes for those four tables match `backend/database/schema.sql` and the backend models. The blog category relationship/index and request-attempt indexes are present.
- A `mysqldump` backup was created before the migration at `C:\Users\HUMANCARE\AppData\Local\Temp\humancare-db-backups\tam_blog_local_20261121_102551.sql` (45,847 bytes). It contains schema and data statements for each of the four existing tables. The backup is outside the project; no existing tables or records were dropped, truncated, or overwritten.
- Applied only `backend/database/migrations/2026_11_20_002_contact_enquiries.sql`. Verification found the new table with 11 columns and indexes `PRIMARY`, `idx_contact_status_created`, `idx_contact_created`, `idx_contact_email`, and `idx_contact_phone`.

### Local app and contact submission

- Started the PHP dev router at `127.0.0.1:8082` and Vite with `npm run dev` at `127.0.0.1:5173`. `.env.local` points Vite’s `/backend/api` proxy to the PHP server.
- Vite returned HTTP 200. An invalid login probe through the Vite proxy returned HTTP 401 JSON (“Invalid credentials”) with no PHP warning. Unauthenticated `/backend/api/admin/contact-enquiries` returned HTTP 401. A successful-authentication (`login_ok`) event was also observed in the local PHP server log after the local DB was configured; no password, email, raw IP, or session ID was recorded in this report. An authenticated server session was present locally, but its session file/cookie was not read or reused for testing.
- Submitted one clearly identified synthetic contact enquiry through the Vite proxy. API returned HTTP 201 with `stored: true` and enquiry ID 1. A direct read-only query against the project-configured PDO connection verified the same row, submitted test fields, default `new` status, and `email_status=failed`.
- SMTP remains intentionally absent. The mailer rejected incomplete SMTP configuration before opening a connection; no email was sent. The row remained stored and the API correctly reported the email-notification failure.

### Admin verification and remaining scope

- Existing admin account rows are present. A successful `login_ok` event and an authenticated session record were observed after the local database became available, indicating an existing account authenticated locally. I did not create accounts, change hashes, or use session state to bypass API authentication.
- The browser automation service was unavailable, so I could not independently inspect the rendered admin page or browser console. I also could not verify the Contact Enquiries list, detail view, search/filter controls, status/note persistence, dashboard counts, or authenticated session continuity in the user interface through an authenticated browser session. Unauthenticated route protection is verified; authenticated UI verification remains pending confirmation in the user's browser.
- The contact test row remains intentionally in `tam_blog_local` as synthetic QA data (ID 1). No production/Hostinger database or configuration was accessed. PayU/payment functionality remains untouched.

### Status

| Requirement                                           | Result                                                                     |
| ----------------------------------------------------- | -------------------------------------------------------------------------- |
| Local app points to `tam_blog_local`                  | Verified through project PDO (`SELECT DATABASE()`)                         |
| Existing CMS tables and records preserved             | Backup verified; additive migration only                                   |
| Contact enquiry migration                             | Applied and table/indexes verified                                         |
| Existing admin login flow                             | Successful `login_ok` observed; invalid synthetic credentials returned 401 |
| Contact form API persistence                          | HTTP 201; row ID 1 read back from `tam_blog_local`                         |
| Actual React form interaction                         | Not browser-tested; request exercised through the configured Vite proxy    |
| Authenticated Contact Enquiries UI and edit workflows | Pending authenticated browser verification                                 |
| Email delivery                                        | Disabled/pending; no SMTP connection or email was sent                     |
| Production configuration/deployment                   | Not performed                                                              |

### Verification supplement (21 November 2026)

- After the prior status entry, the PHP dev-server log recorded successful `login_ok` authentication events, and a local PHP session containing an authenticated admin identity was present. Session IDs and account details were not read or reported. This confirms the existing login path accepted an existing account and wrote authenticated session state; I did not reuse that session to call protected APIs.
- A second local contact row (ID 2) appeared after the marked synthetic row. A privacy-preserving check confirmed it does not match this agent's synthetic test marker; its submitted content was not read or changed. It has `email_status=failed` because SMTP remains unconfigured, and no message was sent. Please treat its origin/content as unclassified until you confirm it was your local test.
- The login and contact-enquiry pages were not visually inspected and the authenticated contact list/detail/update actions were not exercised through an authenticated browser session. The browser-control connection was unavailable. Thus authentication was verified at the PHP log/session level, while the contact-management UI acceptance remains incomplete.

## 14. Contact Enquiry Simplification and Dashboard Filters (21 November 2026)

### Implementation

- Updated `src/admin/pages/AdminContactEnquiries.jsx` to remove status selection, internal notes, save/update controls, and associated state/API calls. The detail view now shows the enquiry ID in its title plus customer name, email, phone, service, submission time, email notification status, and customer message. The existing close control and responsive modal styling remain.
- Updated `backend/models/ContactEnquiry.php` and `backend/routes/admin-api.php`: list/detail projections no longer select or return enquiry status, `admin_notes`, or `updated_at`; status/notes update methods and the protected PUT handler were removed. The list now supports `all`, `last_7_days`, and `email_failed` filters, search, and fixed newest-first pagination. Email delivery status updates remain for the public contact submission flow.
- Updated `src/admin/pages/AdminDashboard.jsx` with exactly three enquiry cards: Total Enquiries, New Enquiries (last seven days), and Email Failed. Each is a React Router link to its matching `filter` query. Added hover and keyboard focus styling in `src/admin/admin.css`.
- The Contact Enquiries page reads `filter` from the URL query and keeps it there when the page refreshes. Its filter selector includes “All enquiries” to clear the filter. Search and pagination are applied alongside the selected filter.
- New Enquiries is calculated as `created_at >= DATE_SUB(NOW(), INTERVAL 7 DAY)`. The app config sets the MySQL session timezone to the PHP `APP_TIMEZONE` (`Asia/Kolkata`), verified as MySQL `+05:30`. Email Failed counts every row with `email_status='failed'`, with no date cutoff.
- No DB schema change was made. The legacy `status` and `admin_notes` columns remain in `tam_blog_local` so their existing values and records are preserved; the enquiry application code no longer queries or returns them.

### Local Database Results

The selected database is `tam_blog_local`. Current counts are from the actual database after the synthetic regression submission:

| Dashboard card | Query result |
|---|---:|
| Total Enquiries | 3 |
| New Enquiries (created in the last 7 days) | 3 |
| Email Failed (all time) | 3 |

The three local entries include one clearly marked synthetic regression enquiry created for this update (ID 3); its notification status is failed because SMTP remains unconfigured. The other two existing rows were not changed or deleted. No email was sent. The synthetic row remains in the local database and is included in the displayed counts.

### Verification Results

| Check | Result |
|---|---|
| `npm run lint` | Passed |
| PHP syntax (`ContactEnquiry.php`, `admin-api.php`) | Passed |
| Vite production build to system temp | Passed (1,893 modules transformed); existing empty `vendor-react` chunk warning remains |
| DB dashboard summary | Verified 3 total / 3 last seven days / 3 failed against `tam_blog_local` |
| Model list filters | All / last seven days / failed each returned 3; failed-filter search returned 1 |
| Pagination | Limit 1 returned one row with total 3 |
| Detail projection | Contains exactly id, customer name/email/phone, service, message, email status, created timestamp; no status or notes fields |
| Contact form regression | Vite proxy returned HTTP 201; synthetic ID 3 read back; email status failed with SMTP disabled |
| Status/notes feature references | No status/notes UI, model methods, update endpoint, or dashboard status calculations remain in contact-enquiry application code |
| Removed update API | PUT to the former enquiry update route returns HTTP 404 |
| Protected APIs | Unauthenticated stats, enquiry list, and detail requests each returned HTTP 401 |
| Filtered SPA URLs | All three `/admin/contact-enquiries?filter=...` URLs returned the SPA document with HTTP 200; actual post-login rendering/click interaction was not automated in a browser |
| Data/schema | No schema migration or destructive query performed; existing enquiry rows were not edited/deleted |

### Remaining Verification Limit

The browser-control service was unavailable in this environment, so dashboard cards were verified from their actual Router links, API/model filters, query persistence code, and successful build rather than by mouse/keyboard interaction in a browser. Protected admin APIs remain protected. The local account previously authenticated successfully in this environment; this change did not alter authentication. Production, PayU, and SMTP were not touched.

## 15. Dashboard Blog and Category Card Navigation Follow-up (21 November 2026)

- Made every dashboard metric card clickable, including blog and category cards. Destinations are: Total blogs -> `/admin/blogs`; Published -> `/admin/blogs?status=published`; Drafts -> `/admin/blogs?status=draft`; Archived -> `/admin/blogs?status=archived`; Categories -> `/admin/categories`. The three enquiry card destinations are unchanged.
- Updated `src/admin/pages/AdminBlogs.jsx` to read the blog status filter from the URL and write filter changes back to the URL. This makes dashboard status destinations work on arrival and survive refresh while preserving the existing blog management layout and interactions.
- The existing shared card link styles provide hover and keyboard-focus states for all linked dashboard metrics.
- Verification: `npm run lint` passed; PHP syntax checks passed; Vite production build passed to the system temp directory (1,893 modules; existing empty `vendor-react` chunk warning); all target SPA URLs returned HTTP 200. No database, production, or payment changes were made. Browser click/visual testing remains unavailable in this environment.
