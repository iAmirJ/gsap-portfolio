import { createHash } from "node:crypto";
import { isIP } from "node:net";

const policies = { chat: [40, 600], contact: [3, 3600] };
const buckets = new Map();
let nextCleanup = 0;

// Redis executes this as one operation across concurrent serverless instances.
const consume = `local n = redis.call('INCR', KEYS[1])
if n == 1 then redis.call('EXPIRE', KEYS[1], ARGV[1]) end
if n > tonumber(ARGV[2]) then return redis.call('TTL', KEYS[1]) end
return 0`;

export async function rateLimit(route, forwarded, peer) {
  const [limit, seconds] = policies[route];
  const candidate = process.env.VERCEL === "1" ? forwarded : peer;
  const ip = typeof candidate === "string" && isIP(candidate.trim()) ? candidate.trim() : "unknown";
  const digest = createHash("sha256").update(ip).digest("hex");
  const key = "portfolio:limit:" + route + ":" + digest;
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  if (url || token) {
    try {
      if (!url || !token) throw new Error();
      const res = await fetch(url, { method: "POST", headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
        body: JSON.stringify(["EVAL", consume, "1", key, seconds, limit]), signal: AbortSignal.timeout(2500) });
      if (!res.ok) throw new Error();
      const { result } = await res.json();
      if (!Number.isInteger(result) || result < 0) throw new Error();
      return result;
    } catch { return 60; } // Pause provider calls while the configured shared store is unavailable.
  }
  const now = Date.now();
  if (now >= nextCleanup) {
    for (const [id, entry] of buckets) if (entry.until <= now) buckets.delete(id);
    nextCleanup = now + 60000;
  }
  let bucket = buckets.get(key);
  if (!bucket || bucket.until <= now) {
    if (!bucket && buckets.size >= 20000) return 60;
    bucket = { count: 0, until: now + seconds * 1000 };
    buckets.set(key, bucket);
  }
  if (bucket.count >= limit) return Math.ceil((bucket.until - now) / 1000);
  bucket.count++;
  return 0;
}
