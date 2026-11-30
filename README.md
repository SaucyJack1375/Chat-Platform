# Local Chatwoot

This is the Phase 0 local stack: Chatwoot Community Edition, its Sidekiq
worker, PostgreSQL with pgvector, Redis, Mailpit, nginx, and the NestJS API. This configuration is
for local development, not a public or production deployment.

## First start

Install and start Docker Desktop. In PowerShell, from this directory, create
the local configuration once:

```powershell
if (Test-Path .env) { throw '.env already exists; keep the existing secrets.' }
Copy-Item .env.example .env -ErrorAction Stop
function New-HexSecret([int]$length) {
    $bytes = New-Object byte[] $length
    $rng = [System.Security.Cryptography.RandomNumberGenerator]::Create()
    try { $rng.GetBytes($bytes) } finally { $rng.Dispose() }
    return -join ($bytes | ForEach-Object { '{0:x2}' -f $_ })
}
$path = (Resolve-Path .env).Path
$content = [System.IO.File]::ReadAllText($path)
$content = $content.Replace('replace_with_128_hex_characters', (New-HexSecret 64))
$content = $content.Replace('replace_with_postgres_hex', (New-HexSecret 32))
$content = $content.Replace('replace_with_redis_hex', (New-HexSecret 32))
[System.IO.File]::WriteAllText($path, $content, [System.Text.UTF8Encoding]::new($false))
```

Keep `.env` private and retain it across restarts. The command generates
independent random secrets; do not use the example placeholders as passwords.
Do not regenerate the file for an existing installation: changing the
PostgreSQL password in `.env` does not change it in the existing database
volume, and changing `SECRET_KEY_BASE` invalidates signed sessions.

Also copy `api/.env.example` to `api/.env` if it does not exist yet; Compose
expects that file even when starting only Chatwoot. Leave existing files intact.
Then prepare the Chatwoot database and start its services:

```powershell
docker compose run --rm rails bundle exec rails db:chatwoot_prepare
docker compose up -d rails sidekiq chatwoot-proxy
docker compose ps
```

Open http://localhost:3000 and create your local owner account. For Step 2,
create a Website inbox and copy its website token and HMAC key from its
configuration. Keep the HMAC key private.

## Start the API and full stack

Configure `api/.env` from `api/.env.example` with the inbox HMAC key and a
random JWT secret of at least 32 characters. Then, from the repository root:

```powershell
docker compose up -d --build
```

The API is at http://localhost:3003 (override with `API_PORT` in the root
`.env`). Dependencies, Linux Prisma generation and compilation happen during
the image build. A one-shot migration container applies pending API migrations
before the API starts; test-user seeding remains an explicit local command.
See [API instructions](api/README.md#run-in-docker) for details.

## Client app

The React client runs at http://localhost:5173 with login and a protected
`/me` page. See [client setup](client/README.md) for environment configuration,
startup commands and the two seeded-client test flows.

## Admin app

The admin portal runs at http://localhost:5174 with `/login`, `/chat` and
`/users`. See [admin setup](admin/README.md) for startup, owner-only provisioning,
inbox assignment and browser limitations.

Compose includes a local nginx proxy on port 3000 in front of Chatwoot.
It allows dashboard framing specifically from the local admin origin while
leaving Website widget paths unchanged. It does **not** implement production
HTTPS or the office-IP restrictions yet.

## Local mail, webhook and archive

Phase 0 Step 6 is available. Mailpit's captured-email UI is at
**http://localhost:8025**. Follow the [API setup and verification instructions](api/README.md#phase-0-step-6-local-mail-webhooks-and-archiving)
on **each machine**: save that installation's owner Application API token,
run the local integration script, and recreate the API. The script registers
the signed webhook and File Archiver Dashboard App.

The archive panel appears inside a Chatwoot conversation. **General** and
**Cases** store audited copies in a persistent Docker volume; originals remain
in Chatwoot. Emails are generic, content-free notifications throttled once
per conversation per 15 minutes.

## Notes

- PostgreSQL is available to programs on the host at `localhost:5433`, not
  5432, which is already in use on this machine. Inside Compose its address is
  `postgres:5432`; its user is `chatwoot` and its password is in `.env`.
  The host-run API's `DATABASE_URL` must use port 5433 and that password.
  Compose overrides the container API's URL to use `postgres:5432/api_dev`.
- Redis is only reachable by containers on the Compose network. Chatwoot and
  PostgreSQL are published only on localhost.
- Database, Redis, and uploaded files persist in Docker named volumes.
  `docker compose down` stops the stack without deleting them. Do not add
  `-v` unless you intend to delete local data.
- All development emails are caught by Mailpit, not sent to real mailboxes.
- If startup fails, inspect `docker compose logs rails sidekiq postgres redis`.
  Give Docker Desktop at least 4 GB of memory. Check that ports 3000 and 5433
  are free.
- The Chatwoot image is pinned. When deliberately upgrading, follow the
  [official Docker guide](https://developers.chatwoot.com/self-hosted/deployment/docker)
  and run `db:chatwoot_prepare` for the new version before starting it.
