import crypto from 'node:crypto';

function getSecret() {
  return process.env.ACCESS_SECRET || 'reijjb-default-access-secret-change-in-env';
}

function verifyToken(token) {
  if (!token || typeof token !== 'string' || !token.includes('.')) return null;
  const [payload, sig] = token.split('.');
  if (!payload || !sig) return null;
  const expected = crypto
    .createHmac('sha256', getSecret())
    .update(payload)
    .digest('base64url');
  if (sig.length !== expected.length) return null;
  if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;
  try {
    return JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
  } catch {
    return null;
  }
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
  const token = String(req.query?.token || '').trim();
  const parsed = verifyToken(token);
  if (!parsed?.h) {
    return res.status(200).json({ allowed: false });
  }

  const existing = await kvFetch(`/hget/subscribers/${encodeURIComponent(parsed.h)}`);
  if (existing?.result) {
    try {
      const record = JSON.parse(existing.result);
      if (record.status !== 'subscribed') {
        return res.status(200).json({ allowed: false });
      }
    } catch {
      // ignore parse error
    }
  }

  return res.status(200).json({ allowed: true, handle: parsed.h });
}
