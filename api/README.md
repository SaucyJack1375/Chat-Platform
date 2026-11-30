# NestJS API

This is the initial NestJS scaffold with a Prisma schema and local seed data.
It does not yet implement authentication or Chatwoot integration.

## Run locally

Use Node.js 24 LTS (at least 24.15) and npm. From this directory:

```powershell
npm ci
npm run start:dev
```

Open http://localhost:3001. The scaffold's default response is `Hello World!`.
Stop the server with Ctrl+C. `npm ci` installs the versions recorded in
`package-lock.json`; you do not need a global Nest CLI.

The API reads and validates configuration from its `.env` on startup.

```powershell
npm run build
npm test -- --runInBand
npm run test:e2e -- --runInBand
```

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
