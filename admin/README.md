# Admin portal

Phase 0 Step 5: a separate React/Vite app with platform login, the embedded
Chatwoot agent inbox and a client chat-access table. No Chatwoot secret is
included in this app.

## Run locally (Windows or Ubuntu)

Use Node.js 24 LTS (at least 24.15) and npm. From this directory:

```sh
npm ci
npm run dev
```

Open http://localhost:5174. Defaults target the Docker API on port 3003 and
Chatwoot on port 3000. To change them, create `.env` using `.env.example`.
Only `VITE_API_URL` and `VITE_CHATWOOT_URL` belong here, never the Platform
App token, HMAC key or JWT secret. Vite configuration is public and baked into
the production build.

The API must allow `ADMIN_ORIGIN=http://localhost:5174` as well as the client
origin. Use `localhost`, not `127.0.0.1`, in the browser so cookies, CORS and
framing match. Start the Docker stack from the repository root:

```sh
docker compose up -d --build
```

## First-run agent provisioning

See [API setup](../api/README.md#admin-provisioning-and-sso) for Platform App
permissions and the owner-only provisioning script. Sign into this app with a
NestJS admin, not the original Chatwoot installation owner. The seeded local
admin is `admin@test.local` / `test1234`; replace test credentials before
deployment.

After provisioning, the original Chatwoot owner must add that agent in
**Settings > Inboxes > Website inbox > Collaborators**, keeping existing
collaborators selected. Without this, SSO works but that inbox's conversations
are not visible to the agent.

## Pages

- `/login`: cookie-based login through the same API as the client app.
  Non-admin accounts return here with an explicit access message.
- `/chat`: fetches a fresh SSO link on every mount. The link lives only in
  component state, never in React Query, browser storage or logs. The new-tab
  fallback requests its own fresh link. Allow popups if prompted.
- `/users`: lists clients only. Turning chat OFF requires confirmation.
  Changes take effect when the client's profile refreshes (including focus
  refetch); they do not remotely revoke an existing Chatwoot session/signature.

The development nginx proxy removes `SAMEORIGIN` only for Chatwoot dashboard
paths and sets `frame-ancestors 'self' http://localhost:5174`. Widget paths keep
their original headers, so the client portal remains usable. This is not the
production nginx/IP allowlist configuration. Configure HTTPS, real domains and
the plan's office-IP restrictions before deployment.

Safari and other browsers may restrict embedded authentication/storage;
the new-tab button is the fallback. Platform logout removes the API cookie and
unmounts the inbox, but does not revoke a separate Chatwoot login. On shared
computers also sign out inside Chatwoot. Client/admin apps share the API cookie
on localhost; use separate browser profiles/private windows to test different
platform users simultaneously.

## File Archiver panel

The real HTML entry `dashboard-app.html` is built alongside the main SPA.
The API's [local integration setup](../api/README.md#phase-0-step-6-local-mail-webhooks-and-archiving)
registers it in Chatwoot automatically. Keep the Vite server running.

Open a conversation in `/chat`, then select **File Archiver** in the
conversation details. It lists client attachments, lets you choose **General**
or **Cases**, and saves an audited copy. The original remains in Chatwoot.
The receipt shows the relative storage path and audit ID. Failed private-note
delivery can be retried with **Finish audit note**, without duplicating the copy.

The panel accepts `appContext` only from its direct Chatwoot parent with the
configured `VITE_CHATWOOT_URL` origin. These context IDs are not credentials:
every API request still requires the NestJS admin cookie, and the API fetches
attachment ownership itself. Do not put an API token in Dashboard App URLs.
An expired session returns through `/login?next=archive`, not a recursively
embedded inbox.

When serving the production build, keep the separate `dashboard-app.html`
entry and permit framing by both the Chatwoot origin and the top-level admin
origin in `frame-ancestors` (all ancestors must be allowed).

## Checks and build

```sh
npm test
npm run lint
npm run build
```

`dist` contains the static production app; configure the static server's SPA
fallback for `/login`, `/chat` and `/users`. Production hardening and frontend
containerization remain separate steps.
