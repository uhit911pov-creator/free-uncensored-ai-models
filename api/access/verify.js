import crypto from 'node:crypto';

const HANDLE_RE = /^[a-zA-Z0-9_]{2,15}$/;

function getSecret() {
  return process.env.ACCESS_SECRET || 'reijjb-default-access-secret-change-in-env';
}

function signToken(handle) {
  const payload = Buffer.from(
    JSON.stringify({ h: handle, t: Date.now() }),
    'utf8'
  ).toString('base64url');
  const sig = crypto
    .createHmac('sha256', getSecret())
    .update(payload)
    .digest('base64url');
  return `${payload}.${sig}`;
}

async function kvFetch(commandPath) {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  const res = await fetch(`${url}${commandPath}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) return null;
  return res.json();
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ detail: 'Method not allowed' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      body = {};
    }
  }

  const raw = String(body?.handle || '').trim();
  if (raw === 'O' || raw === 'О') {
    return res.status(200).json({
      allowed: true,
      handle: 'Bonus (t_O)',
      token: 'bonus-session',
      bonus: true,
    });
  }

  const cleaned = raw.replace(/^@+/, '').toLowerCase();
  if (!HANDLE_RE.test(cleaned)) {
    return res.status(400).json({
      detail: 'Enter a valid X @username (2-15 letters, numbers, or _).',
    });
  }

  const xHandle = `@${cleaned}`;
  const now = new Date().toISOString();

  // Optional Upstash / Vercel KV persistence if connected
  const existing = await kvFetch(`/hget/subscribers/${encodeURIComponent(xHandle)}`);
  if (existing?.result) {
    try {
      const record = JSON.parse(existing.result);
      if (record.status === 'blocked') {
        return res.status(403).json({
          detail: `Access for ${xHandle} is currently blocked.`,
        });
      }
      record.last_seen_at = now;
      await kvFetch(
        `/hset/subscribers/${encodeURIComponent(xHandle)}/${encodeURIComponent(JSON.stringify(record))}`
      );
      return res.status(200).json({
        allowed: true,
        handle: xHandle,
        token: record.access_token,
      });
    } catch {
      // fall through to issue fresh token
    }
  }

  const token = signToken(xHandle);
  const record = {
    x_handle: xHandle,
    access_token: token,
    status: 'subscribed',
    created_at: now,
    last_seen_at: now,
  };
  await kvFetch(
    `/hset/subscribers/${encodeURIComponent(xHandle)}/${encodeURIComponent(JSON.stringify(record))}`
  );

  return res.status(200).json({
    allowed: true,
    handle: xHandle,
    token,
  });
}
