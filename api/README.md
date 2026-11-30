# NestJS API

This NestJS API includes login, logout, authorization guards and a protected
profile endpoint with signed Chatwoot identities. Agent SSO, webhooks and
archiving are deferred until the later Phase 0 steps that exercise them.

## Run locally

Use Node.js 24 LTS (at least 24.15) and npm. From this directory:

```powershell
npm ci
npm run start:dev
```

Stop the server with Ctrl+C. `npm ci` installs the versions recorded in
`package-lock.json`; you do not need a global Nest CLI.

The API reads and validates configuration from its `.env` on startup.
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

## Next: containerizing the API

No API container is configured yet. The next step is:

1. Add an API `.dockerignore` excluding `.env`, `node_modules`, `dist` and
   host-generated `generated/prisma` files. Never bake secrets into an image.
2. Add a multi-stage Dockerfile using Node 24 LTS. In the build stage run
   `npm ci`, `npx prisma generate`, and `npm run build`. Generate the Prisma
   client inside Linux, rather than copying Windows binaries.
3. Keep production dependencies, `dist`, and `generated/prisma` in the runtime
   image and run `node dist/main.js` as a non-root user. The generated client
   must stay alongside `dist`, since the compiled API imports it by relative
   path. Supply the database URL only at runtime.
4. Add an `api` service with `build: ./api`, `env_file: ./api/.env`, localhost
   mapping `127.0.0.1:3001:3001`, and a healthy-Postgres dependency. Inside
   Docker override `DATABASE_URL` to use `postgres:5432/api_dev`, with the same
   database credentials, and use `http://rails:3000` for server-to-server
   Chatwoot calls. Do not use the published host database port inside Docker.
5. Apply committed migrations with `prisma migrate deploy` using an image
   stage that includes the Prisma CLI; do not run `migrate dev` or seed
   automatically at container startup. Then use `docker compose up -d --build api`
   and repeat login and `/me` tests against localhost:3001.

For local HTTP keep `NODE_ENV=development` so browsers send the cookie;
production requires HTTPS and `NODE_ENV=production`. Keep the host-side API
process stopped when starting a container on the same host port. Future browser
frontends still use localhost addresses, not Docker service names.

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
