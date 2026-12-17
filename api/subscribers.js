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
  if (req.method !== 'GET') {
    return res.status(405).json({ detail: 'Method not allowed' });
  }

  const data = await kvFetch('/hgetall/subscribers');
  if (!data) {
    return res.status(200).json({
      total: 0,
      subscribers: [],
      storage: 'stateless-hmac (add UPSTASH_REDIS_REST_URL / KV_REST_API_URL in Vercel for persistent list)',
    });
  }

  const raw = Array.isArray(data.result) ? data.result : [];
  const subscribers = [];
  for (let i = 1; i < raw.length; i += 2) {
    try {
      const rec = JSON.parse(raw[i]);
      subscribers.push({
        x_handle: rec.x_handle,
        status: rec.status,
        created_at: rec.created_at,
        last_seen_at: rec.last_seen_at,
      });
    } catch {
      // skip invalid entry
    }
  }

  return res.status(200).json({ total: subscribers.length, subscribers });
}
