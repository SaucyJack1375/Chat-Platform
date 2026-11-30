# Client portal

Vite + React + TypeScript. The login page uses the NestJS cookie session; the
protected `/me` page shows the current profile and, for chat-enabled users,
the Chatwoot widget. There is no JWT in localStorage or frontend JavaScript.

## Run locally

Use Node 24 LTS (at least 24.15) and npm. Start the Docker backend from the
repository root:

```powershell
docker compose up -d --build
```

In this directory:

```powershell
npm ci
Copy-Item .env.example .env
# Set VITE_CHATWOOT_WEBSITE_TOKEN in .env to your public Website inbox token.
npm run dev
```

Do not overwrite an existing `.env`. The current machine's client `.env`
is already configured with the public token; it is ignored by Git.

Open **http://localhost:5173**. The API is at `http://localhost:3003` and
Chatwoot is at `http://localhost:3000`. Stick to `localhost` in the browser,
not `127.0.0.1`, so the origin and cookie settings match. The Vite server
refuses to silently choose another port if 5173 is occupied.

The API allows credentialed CORS from `CLIENT_ORIGIN`, defaulting to
`http://localhost:5173`. If you change the frontend origin, update that API
setting and recreate/restart the API. If you change `API_PORT`, update
`VITE_API_URL` to match. Environment changes require restarting Vite; build
variables are baked into the production bundle.

Only the **public website token** belongs in the client. Never put the inbox
HMAC key, platform token, JWT secret or database URL in a `VITE_` variable.

## Flow

1. `/login` posts email/password and `trustPC: false` to `/auth/login`.
2. The browser stores the HTTP-only session cookie. Every API call includes
   credentials; an unauthorized session redirects to `/login`.
3. `/me` loads the profile through React Query. The protected layout mounts
   the widget only if the response includes a chat-enabled, signed identity.
4. On `chatwoot:ready`, the widget calls `setUser` with the exact identifier,
   name, email and `identifier_hash` from the backend. The browser does not
   compute the signature.
5. Logout calls `/auth/logout`, resets/hides Chatwoot, clears the query cache
   and navigates to `/login`. A full navigation also drops the SDK's in-memory
   identity. Widget downloads/identity errors are shown on the profile page.

## Local checks

The seeded password is `test1234` (development only):

- `client1@test.local`: profile and chat button; messages appear in Chatwoot.
- `client2@test.local`: profile, "Chat disabled", no widget or SDK download.
- Refresh `/me` to verify session restoration; logout, then try the other user
  to verify that the previous user's widget is gone.
- Keep the client and Chatwoot agent dashboard in separate normal/incognito
  browser sessions when testing conversations.
- Check `/me` in browser Network tools: client1 receives signed identity fields;
  client2 does not. Strict identity enforcement is a separate Chatwoot inbox
  setting in the later hardening step, not a feature of hiding the widget.

```powershell
npm run build
npm run lint
npm test
```

`npm run build` produces `dist`. A production static server must serve
`index.html` for `/login` and `/me` routes (SPA fallback). Frontend Docker/static
hosting and the admin app are not configured in this step.
