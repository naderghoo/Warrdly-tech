import { getCloudflareContext } from "@opennextjs/cloudflare";

/** Anti-abuse checks for /api/lead: per-IP rate limit and Cloudflare Turnstile. */

type RateLimiter = { limit(opts: { key: string }): Promise<{ success: boolean }> };

const env = (k: string) => process.env[k]?.trim() || "";

export function clientIp(req: Request) {
  return (
    req.headers.get("cf-connecting-ip") ||
    req.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
    req.headers.get("x-real-ip") ||
    "unknown"
  );
}

function binding(): RateLimiter | undefined {
  try {
    const e = getCloudflareContext().env as unknown as Record<string, unknown>;
    const rl = e.LEAD_RATE_LIMITER as RateLimiter | undefined;
    return rl && typeof rl.limit === "function" ? rl : undefined;
  } catch {
    return undefined; // `next dev` without the Cloudflare context
  }
}

// Fallback for local dev or if the binding is missing: per-isolate fixed window.
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 3;
const hits = new Map<string, { n: number; reset: number }>();

function memoryLimit(key: string) {
  const now = Date.now();
  if (hits.size > 5000) for (const [k, v] of hits) if (v.reset < now) hits.delete(k);
  const h = hits.get(key);
  if (!h || h.reset < now) {
    hits.set(key, { n: 1, reset: now + WINDOW_MS });
    return true;
  }
  h.n += 1;
  return h.n <= MAX_PER_WINDOW;
}

/** true = allowed. Never blocks a lead because the limiter itself failed. */
export async function allowRequest(key: string) {
  const rl = binding();
  if (rl) {
    try {
      return (await rl.limit({ key })).success;
    } catch (err) {
      console.error("[lead] rate limiter error", err);
    }
  }
  return memoryLimit(key);
}

/**
 * Verify a Turnstile token server-side. Enforced only when both the secret and the
 * (build-time) site key are set, so a missing site key can never lock out every lead.
 */
export async function verifyTurnstile(token: string, ip: string) {
  const secret = env("TURNSTILE_SECRET_KEY");
  if (!secret || !process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY) return true;
  if (!token) return false;
  try {
    const body = new FormData();
    body.append("secret", secret);
    body.append("response", token);
    if (ip !== "unknown") body.append("remoteip", ip);
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body });
    const json = (await res.json()) as { success?: boolean; "error-codes"?: string[] };
    if (!json.success) console.warn("[lead] turnstile rejected", json["error-codes"]);
    return json.success === true;
  } catch (err) {
    // Cloudflare outage: fail closed so the form can't be flooded while verification is down
    console.error("[lead] turnstile verify failed", err);
    return false;
  }
}
