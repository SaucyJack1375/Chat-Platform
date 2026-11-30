# NestJS API

This NestJS API includes login, logout, authorization guards and a protected
profile endpoint with signed Chatwoot identities, admin agent provisioning,
SSO and client chat-access management. Webhooks and archiving are deferred.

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
