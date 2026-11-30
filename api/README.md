# NestJS API

This NestJS API includes login, logout, authorization guards and a protected
profile endpoint with signed Chatwoot identities, admin agent provisioning,
SSO, client chat-access management, signed offline-message webhooks and audited
attachment copies.

## Run locally

Use Node.js 24 LTS (at least 24.15) and npm. From this directory:

```powershell
npm ci
npm run start:dev
```

Stop the server with Ctrl+C. `npm ci` installs the versions recorded in
`package-lock.json`; you do not need a global Nest CLI.

The API reads and validates configuration from its `.env` on startup.
`CLIENT_ORIGIN` defaults to `http://localhost:5173` and is the exact browser
origin allowed for credentialed CORS from the client app. `ADMIN_ORIGIN`
defaults to `http://localhost:5174`; both origins are explicitly allowed.
Use `.env.example` as a template, replace its placeholders, and generate a
unique random JWT secret of at least 32 characters. Set `NODE_ENV=production`
when using HTTPS in production; this makes the session cookie `Secure`.

```powershell
npm run build
npm test -- --runInBand
npm run test:e2e -- --runInBand
```

## Local authentication

After seeding, start the API and test login from another terminal:

```powershell
@{ email = 'client1@test.local'; password = 'test1234'; trustPC = $false } | ConvertTo-Json -Compress | curl.exe -i -c cookies.txt -X POST http://localhost:3001/auth/login -H "Content-Type: application/json" --data-binary '@-'
curl.exe -i -b cookies.txt http://localhost:3001/me
curl.exe -i -b cookies.txt -c cookies.txt -X POST http://localhost:3001/auth/logout
```

Successful login returns a `session` cookie with `HttpOnly`, `SameSite=Lax`
and an eight-hour expiry. Logout expires the browser cookie; it does not revoke
copies of an already issued JWT, which remain valid until expiry. Protect
`cookies.txt` as a credential and delete it after testing. In production use
HTTPS and `NODE_ENV=production`.
Admin routes can use `AdminGuard` on its own; it authenticates the session and
checks the user's current database role.

## Profile and Chatwoot identity

`GET /me` requires the login cookie and returns `id`, `email`, `name`, `role`,
`chatEnabled` and `createdAt`. It never returns a password hash or inbox key,
and sends `Cache-Control: no-store`.

When `chatEnabled` is true, the response also includes `chatwootIdentifier`
(the user ID as a string) and `chatwootHash` (a 64-character hexadecimal
HMAC-SHA256 signature of that exact string using `CHATWOOT_HMAC_KEY`). Both
properties are omitted when chat is disabled. Login as each seeded client and
call `/me` with that login's cookie to compare the responses.

The profile reads current database settings on every request. Already-issued
identity signatures are not revoked by toggling the flag. Strict identity
validation must also be enabled in Chatwoot at the plan's later validation
step; hiding the widget or omitting a hash alone does not block anonymous chat.

## Admin provisioning and SSO

Add these backend-only settings to `.env`:

```dotenv
ADMIN_ORIGIN=http://localhost:5174
ADMIN_OWNER_EMAIL=admin@test.local
CHATWOOT_ACCOUNT_ID=2
CHATWOOT_PLATFORM_TOKEN=replace-with-your-platform-app-token
CHATWOOT_PUBLIC_URL=http://localhost:3000
```

Use your actual account ID from `/app/accounts/<id>/settings/general`.
`ADMIN_OWNER_EMAIL` identifies a current **NestJS admin**, not the original
Chatwoot installation superadmin. It is an allowlist for agent provisioning,
not a new database role. Chatwoot settings are optional while only using the
client app; unconfigured admin chat calls fail explicitly.

Create a Platform App at Chatwoot `/super_admin`, then copy its Access Token
privately. A profile API token and the Website token are not interchangeable
with it. For an existing UI-created account, the installation owner must grant
permission in the Chatwoot Rails console:

```sh
docker compose exec rails bundle exec rails console
```

```ruby
PlatformApp.pluck(:id, :name)
# Replace both IDs with the values from your own installation.
PlatformAppPermissible.find_or_create_by!(
  platform_app: PlatformApp.find(1),
  permissible: Account.find(2)
)
exit
```

Recreate the API after changing `.env`:

```sh
docker compose up -d --build --wait api
```

From the repository root in PowerShell, provision the owner's agent:

```powershell
.\api\scripts\provision-agent.ps1
# Or provision another existing NestJS admin by local database ID:
.\api\scripts\provision-agent.ps1 -UserId 4
```

The script prompts for the NestJS owner's credentials, keeps the cookie in
memory and logs out afterward. On Ubuntu use `pwsh -File
api/scripts/provision-agent.ps1`, or POST the same JSON using a credentialed
API client. Never put tokens or SSO URLs in shell logs.

Provisioning only accepts existing local admins. It creates a remote user with
a random password, saves its remote ID, then adds agent membership. Retry the
same request after a partial membership failure; the stored ID avoids creating
another remote user. An existing Chatwoot user with the same email requires
explicit Platform App permission to that user too; the API does not silently
take ownership. Use distinct agent emails from the installation superadmin.
The Chatwoot owner then adds the agent under the Website inbox's
**Collaborators** tab.

| Endpoint | Access | Payload/result |
| --- | --- | --- |
| `POST /admin/agents` | Configured owner, admin role | `{ "userId": 3 }` -> `{ "userId": 3, "chatwootUserId": 7 }` (example IDs) |
| `GET /admin/chat-sso` | Admin | `{ "url": "..." }`, `Cache-Control: no-store` |
| `GET /admin/users` | Admin | Client IDs, names, emails and chat flags only |
| `PATCH /admin/users/:id/chat-enabled` | Admin | `{ "chatEnabled": true }`; strict boolean, clients only |

`CHATWOOT_URL` is the backend-reachable URL (`http://rails:3000` in Compose).
`CHATWOOT_PUBLIC_URL` must match Chatwoot's `FRONTEND_URL`, reachable by the
browser. Unexpected SSO origins/paths are rejected. SSO links are credentials:
do not cache, log, paste or reuse them. Upstream failures return sanitized
gateway errors; HTTP 401 commonly means missing Platform App permissions.

## Phase 0 Step 6: local mail, webhooks and archiving

Mailpit captures development emails at **http://localhost:8025**; SMTP is
`mailpit:1025` inside Compose and `localhost:1025` for a host-run API.
Both Chatwoot processes and the API use it. Nothing is delivered to real
mailboxes. Do not configure production SMTP credentials in this local stack.
The current mailer intentionally uses plaintext, unauthenticated local SMTP;
production transport/TLS configuration is a separate deployment task.

On each machine, add `CHATWOOT_API_TOKEN` to `api/.env`: use the original
Chatwoot account owner's **Profile Settings > Access Token** from that machine.
This Application API token is different from the Platform App token and is
never sent to either React app. Use a dedicated, minimally scoped integration
account for a production deployment.

Then run from the repository root (Node.js 24 LTS on the host):

```sh
docker compose up -d --wait rails sidekiq chatwoot-proxy mailpit
cd api
npm ci
node scripts/setup-local-integrations.cjs
cd ..
docker compose up -d --build --wait api
```

The additive migration is applied by `api-migrate`; there is no reset or
data deletion. For a host-run API, run `npx prisma migrate deploy` and
`npx prisma generate` from the API directory before starting it.

The setup script is safe to rerun. It:

1. Disables native **email continuity** on the account's Website inboxes.
   Chatwoot's default reply emails contain conversation content; this platform
   sends content-free notifications instead. Other inbox types are untouched.
2. Registers `message_created` at `http://api:3001/webhooks/chatwoot`.
   Chatwoot calls from Docker, so this is not `localhost:3003`.
3. Saves Chatwoot's generated signing secret privately as
   `CHATWOOT_WEBHOOK_SECRET` in `api/.env` without printing it.
4. Registers **File Archiver** at
   `http://localhost:5174/dashboard-app.html` under Dashboard Apps.

Restart/recreate the API after running the script so it reads the signing
secret. Restart the Vite admin server if its build configuration changed.
Both React apps still run separately with `npm ci` then `npm run dev`.

The integration uses `Authorization: Bearer` headers, supported by the pinned
Chatwoot version. nginx drops underscore-containing legacy header names such
as `api_access_token` by default, which otherwise causes misleading 401s.

### Offline notifications

`POST /webhooks/chatwoot` checks `X-Chatwoot-Signature` as
HMAC-SHA256 of `timestamp.rawBody`, validates the timestamp within five minutes,
and validates the message DTO. No JWT is required on this server-to-server
route. The configured Chatwoot account must match.

Incoming client messages, bots and private notes are ignored. For a public
agent reply, the API fetches current conversation/contact data and checks
availability. It resolves the recipient from the **local User table** via the
contact identifier, never from an arbitrary webhook email address. Only
chat-enabled clients receive mail. Emails contain a generic notification and
login link, not message content, attachment names or transcripts.

`notification_windows` atomically reserves one attempt per conversation per
15 minutes in PostgreSQL, surviving API restarts and concurrent requests.
If SMTP delivery fails or is ambiguous, the API returns an error and keeps the
cooldown to avoid duplicate deliveries. This intentionally prefers at-most-once
attempts to retrying possibly delivered emails. Inspect logs/Mailpit and retry
after the cooldown if necessary; this is not a guaranteed-delivery email queue.
Chatwoot's account webhook delivery should not be assumed to retry every error.

Contact presence can remain online for about **90 seconds** after closing the
widget. To test: close/sign out the client, wait for presence to expire, then
send two agent replies. Exactly one **You have a new support message** email
should appear in Mailpit. A private note should produce no notification.

Only IDs and outcomes are logged; raw webhook bodies, mail recipients,
conversation content and credentials are not logged by the API.

### File archive

- `GET /chat/files?conversationId=3&page=1` requires an admin session and returns
  paginated client attachments, allowed destinations and archive status.
- `POST /chat/archive-file` requires an admin session and JSON such as:

  ```json
  { "conversationId": 3, "attachmentId": 4, "destination": "general" }
  ```

- Allowed destinations are `general` (**General**) and `cases` (**Cases**).
  They are not arbitrary filesystem paths. The API looks up attachment
  ownership through the selected account/conversation; callers cannot supply
  a download URL.
- Downloads are restricted to the configured Chatwoot storage origin/path.
  Every redirect is checked; the public URL is mapped to internal `rails:3000`
  in Docker. Cross-host/object-storage downloads are deliberately rejected.
  Configure an approved object-storage policy separately if needed later.
- The maximum archive size is **40 MiB**, enforced on streamed bytes even
  without `Content-Length`. Downloaded size must match Chatwoot metadata.
  Filenames are sanitized, writes use temporary files and an
  atomic rename, and the original Chatwoot attachment is **retained**.
- Copies live in the persistent `archive_data` volume at
  `/app/archive-data/general/...` or `/app/archive-data/cases/...`.
  A host-run API defaults to `api/archive-data`, ignored by Git.
- `file_moves` records the contact identifier, attachment, conversation,
  destination, actual copying admin, timestamps and relative stored path.
  Its unique attachment/destination constraint and worker lease prevent
  duplicate work. Pending attempts remain visible rather than disappearing.
- The API posts a private `[archive:<id>]` audit note. If note delivery fails,
  a retry finishes the audit without recopying the file, searching for an
  already-delivered marker before posting. Uncertain delivery may require a
  30-second wait. Completion requires both the file and audit note.

In the admin inbox, open a conversation and select **File Archiver** in the
conversation details. Select a destination and **Archive copy**. This name is
intentional: the plan calls it a move, but the original is preserved.

Inspect or export copies from the repository root:

```sh
docker compose exec api find /app/archive-data -type f
# Replace the relative path with the path shown by the archive receipt.
docker compose cp api:/app/archive-data/general/conversation-3/4-phase0-archive-test.pdf ./archived-test.pdf
```

The archive volume and database must be backed up together. `docker compose
down` preserves them; `down -v` deletes them. Antivirus is a later hardening
step, so archived files must still be treated as untrusted uploads.

Compose enables `SAFE_FETCH_ALLOW_PRIVATE_NETWORK=true` **only for local
development** so Chatwoot can call the API container. Do not copy this setting
unchanged into production; use the plan's restricted network/proxy setup.

## Run in Docker

From the repository root, with the root `.env` and `api/.env` configured:

```powershell
docker compose up -d --build
docker compose ps --all
docker compose logs --tail 50 api-migrate api
```

The Docker API is at **http://localhost:3003**, leaving port 3001 available for
the host-run API. Use port 3003 in the authentication commands above to test
the container. Both API instances use the same local database. To choose another
Docker host port, set `API_PORT` in the root `.env` and recreate the API.

The setup runs in this order:

1. The multi-stage Dockerfile installs locked dependencies, generates Prisma's
   Linux client and compiles NestJS. The `.dockerignore` allowlist includes only
   build inputs, excluding environment files, host dependencies, generated
   clients, build output and editor files. No real secrets are build arguments.
2. `api-migrate` waits for PostgreSQL, then runs the installed Prisma 6 CLI's
   `migrate deploy`. It creates `api_dev` if missing and applies committed
   migrations without resetting data. Successful exit (`Exited (0)`) is normal;
   failed migrations prevent the API from starting.
3. `api` starts the compiled server as a non-root user. Environment values
   are injected at container creation, not copied into the image. Compose
   overrides `DATABASE_URL` to use the root PostgreSQL password and
   `postgres:5432/api_dev`, and `CHATWOOT_URL` to use `http://rails:3000`.
   Your host-side API `.env` can retain its localhost URLs.

The database URL assumes the root password is URL-safe (the setup generates
hexadecimal passwords). If using a custom password with reserved URL characters,
URL-encode it in a Compose override's database URL. Runtime environment variables
can be read by users with Docker access; runtime injection is not a secret vault.

For **local HTTP**, Compose sets `NODE_ENV=development` so browsers send the
cookie, while still running the compiled server. For production use HTTPS and
override it to `production`. The healthcheck expects `/me` to reject requests
without a session (401); login tests additionally verify database access.

Test users are never seeded automatically. For a fresh local API database:

```powershell
docker compose run --rm api-migrate node node_modules/ts-node/dist/bin.js prisma/seed.ts
```

After code or schema changes, create migrations in development, commit them,
and rerun `docker compose up -d --build`. For environment-only changes, rerun
`docker compose up -d api` (a plain restart does not reload environment files).
To stop just the API, use `docker compose stop api`. Do not use `down -v` unless
you intend to delete database and attachment data.

## Local test users

After applying the Prisma migrations to the local `api_dev` database, run:

```powershell
npx prisma generate
npx prisma db seed
```

The seed creates `client1@test.local` (chat enabled), `client2@test.local`
(chat disabled), and `admin@test.local` (admin), all with password `test1234`.
These are **local development credentials only**; never seed a production
database. Rerunning the seed leaves existing users unchanged, including their
passwords and chat settings. Prisma 6 may also run the configured seed during
development migration or reset workflows.

The manifest includes NestJS config and JWT, Joi, bcrypt, cookie-parser,
class-validator, class-transformer, and Prisma 6 for the planned API. Prisma
6 is used for compatibility with the build plan's Node 20 runtime; the Nest
CLI and schematics require a newer Node version for development. Before
production, review `npm audit`: Prisma 6 currently has high-severity
transitive advisories, and upgrading to Prisma 7 requires a newer Node runtime
and database configuration changes.

Keep `.env` private. `node_modules`, build output and real environment files
are ignored; commit `package.json`, `package-lock.json`, and an
`.env.example` containing placeholders only.
