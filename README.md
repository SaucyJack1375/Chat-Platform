# Local Chatwoot

This is Phase 0, Step 1 of the build plan: Chatwoot Community Edition, its
Sidekiq worker, PostgreSQL with pgvector, and Redis. This configuration is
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

Then prepare the database and start the services:

```powershell
docker compose run --rm rails bundle exec rails db:chatwoot_prepare
docker compose up -d
docker compose ps
```

Open http://localhost:3000 and create your local owner account. For Step 2,
create a Website inbox and copy its website token and HMAC key from its
configuration. Keep the HMAC key private.

## Notes

- PostgreSQL is available to programs on the host at `localhost:5433`, not
  5432, which is already in use on this machine. Inside Compose its address is
  `postgres:5432`; its user is `chatwoot` and its password is in `.env`.
  The future API's host-side `DATABASE_URL` must use port 5433 and that
  password. Create its `api_dev` database separately as described in the plan.
- Redis is only reachable by containers on the Compose network. Chatwoot and
  PostgreSQL are published only on localhost.
- Database, Redis, and uploaded files persist in Docker named volumes.
  `docker compose down` stops the stack without deleting them. Do not add
  `-v` unless you intend to delete local data.
- Email is not configured in this step. The plan adds Mailpit in Step 6;
  do not rely on email delivery until then.
- If startup fails, inspect `docker compose logs rails sidekiq postgres redis`.
  Give Docker Desktop at least 4 GB of memory. Check that ports 3000 and 5433
  are free.
- The Chatwoot image is pinned. When deliberately upgrading, follow the
  [official Docker guide](https://developers.chatwoot.com/self-hosted/deployment/docker)
  and run `db:chatwoot_prepare` for the new version before starting it.
