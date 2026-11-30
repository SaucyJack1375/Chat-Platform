const fs = require('node:fs');
const path = require('node:path');
const { parseEnv } = require('node:util');

const envPath = path.resolve(__dirname, '..', '.env');
const config = parseEnv(fs.readFileSync(envPath, 'utf8'));

async function request(endpoint, method = 'GET', body) {
  const response = await fetch(
    `${(config.CHATWOOT_URL || 'http://localhost:3000').replace(/\/$/, '')}/api/v1/accounts/${config.CHATWOOT_ACCOUNT_ID}${endpoint}`,
    {
      method,
      headers: {
        Authorization: `Bearer ${config.CHATWOOT_API_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: body ? JSON.stringify(body) : undefined,
      signal: AbortSignal.timeout(10000),
      redirect: 'error',
    },
  );
  if (!response.ok)
    throw new Error(
      `Chatwoot configuration request failed: HTTP ${response.status}`,
    );
  return response.json();
}

async function main() {
  if (
    !config.CHATWOOT_API_TOKEN ||
    !/^[1-9]\d*$/.test(config.CHATWOOT_ACCOUNT_ID || '')
  ) {
    throw new Error(
      'Save CHATWOOT_API_TOKEN and CHATWOOT_ACCOUNT_ID in api/.env first.',
    );
  }
  const webhookUrl = 'http://api:3001/webhooks/chatwoot';
  const inboxes = await request('/inboxes');
  if (!Array.isArray(inboxes.payload))
    throw new Error('Unexpected inbox list response');
  for (const inbox of inboxes.payload) {
    if (
      inbox.channel_type === 'Channel::WebWidget' &&
      inbox.continuity_via_email !== false
    ) {
      await request(`/inboxes/${inbox.id}`, 'PATCH', {
        channel: { continuity_via_email: false },
      });
    }
  }
  console.log(
    'Native Website reply emails disabled; the platform sends content-free notifications instead.',
  );
  const result = await request('/webhooks');
  if (!Array.isArray(result.payload?.webhooks))
    throw new Error('Unexpected webhook list response');
  let webhook = result.payload.webhooks.find((item) => item.url === webhookUrl);
  if (!webhook) {
    const created = await request('/webhooks', 'POST', {
      webhook: {
        name: 'Platform offline notifications',
        url: webhookUrl,
        subscriptions: ['message_created'],
      },
    });
    webhook = created.payload?.webhook;
  } else if (!webhook.subscriptions.includes('message_created')) {
    throw new Error(
      'The existing local webhook does not subscribe to message_created. Update it in Chatwoot first.',
    );
  }
  if (
    typeof webhook?.secret !== 'string' ||
    !/^[a-zA-Z0-9_-]{20,}$/.test(webhook.secret)
  ) {
    throw new Error('Chatwoot did not return a valid webhook signing secret.');
  }
  const source = fs.readFileSync(envPath, 'utf8');
  const entry = `CHATWOOT_WEBHOOK_SECRET=${webhook.secret}`;
  const updated = /^CHATWOOT_WEBHOOK_SECRET=.*$/m.test(source)
    ? source.replace(/^CHATWOOT_WEBHOOK_SECRET=.*$/m, entry)
    : `${source.trimEnd()}\n${entry}\n`;
  fs.writeFileSync(envPath, updated, { mode: 0o600 });
  console.log(
    'Local webhook configured; signing secret saved privately in api/.env.',
  );

  const apps = await request('/dashboard_apps');
  if (!Array.isArray(apps))
    throw new Error('Unexpected dashboard-app list response');
  const dashboardUrl = 'http://localhost:5174/dashboard-app.html';
  const existing = apps.find((app) => app.title === 'File Archiver');
  if (
    existing &&
    !existing.content?.some((item) => item.url === dashboardUrl)
  ) {
    throw new Error(
      'A File Archiver app already exists with a different URL; update it in Chatwoot rather than overwriting it.',
    );
  }
  if (!existing) {
    await request('/dashboard_apps', 'POST', {
      dashboard_app: {
        title: 'File Archiver',
        content: [{ type: 'frame', url: dashboardUrl }],
      },
    });
  }
  console.log('File Archiver Dashboard App configured for localhost:5174.');
  console.log(
    'Now recreate the API so it reads the signing secret: docker compose up -d --build --wait api',
  );
}

main().catch((error) => {
  console.error(
    error instanceof Error ? error.message : 'Local integration setup failed.',
  );
  process.exitCode = 1;
});
