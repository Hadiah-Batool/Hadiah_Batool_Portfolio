// api/visit.js — Vercel serverless function backing the taskbar visitor counter.
//
// Storage: Upstash Redis (add it from the Vercel dashboard → Storage → Upstash Redis).
// The integration injects the env vars below automatically.
//
//   GET  /api/visit   → { count }   current total, no increment
//   POST /api/visit   → { count }   increments once and returns the new total

const KEY = "hadiahos:visits";

const REDIS_URL   = process.env.KV_REST_API_URL   || process.env.UPSTASH_REDIS_REST_URL;
const REDIS_TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

async function redis(command) {
  const res = await fetch(`${REDIS_URL}/${command}/${KEY}`, {
    headers: { Authorization: `Bearer ${REDIS_TOKEN}` },
  });
  if (!res.ok) throw new Error(`Upstash ${res.status}`);
  const { result } = await res.json();
  return Number(result) || 0;
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (!REDIS_URL || !REDIS_TOKEN) {
    return res.status(503).json({ error: "Counter storage is not configured" });
  }
  if (req.method !== "GET" && req.method !== "POST") {
    res.setHeader("Allow", "GET, POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const count = await redis(req.method === "POST" ? "incr" : "get");
    return res.status(200).json({ count });
  } catch {
    return res.status(502).json({ error: "Counter storage unavailable" });
  }
}
