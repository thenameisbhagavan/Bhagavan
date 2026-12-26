/**
 * Shared protection for the assistant endpoints.
 *
 * These routes spend money on every call — they proxy a paid API — and they
 * are public by necessity, since the browser has to reach them. The key itself
 * never leaves the server, but the *endpoints* still need guarding or someone
 * else's site can point at them and run up the bill.
 *
 * Three layers, cheapest first:
 *   1. method check
 *   2. origin check  — only this site's pages may call these routes
 *   3. rate limit    — per IP, per route
 */

/** Vite inlines any VITE_* variable into the browser bundle. A secret must
 *  never carry that prefix; this is asserted at call time so a future rename
 *  cannot quietly leak the key. */
export function getApiKey() {
  if (process.env.VITE_OPENAI_API_KEY) {
    throw new Error(
      "VITE_OPENAI_API_KEY is set. A VITE_ prefix publishes the value to the " +
        "browser bundle. Rename it to OPENAI_API_KEY."
    );
  }
  return process.env.OPENAI_API_KEY || "";
}

export function clientIp(req) {
  return (
    (req.headers["x-forwarded-for"] || "").split(",")[0].trim() ||
    req.socket?.remoteAddress ||
    "unknown"
  );
}

/* Per-instance counters, pinned to globalThis.
   The module object itself is not a reliable home for this: Vite's dev server
   re-evaluates the module on every request, and a serverless runtime may
   re-import it, either of which silently resets a module-level Map and turns
   the limit off. globalThis survives both.

   Serverless instances still do not share memory with each other, so this is
   a speed bump rather than a guarantee — the real backstop is a spend limit
   on the OpenAI account. */
const buckets = (globalThis.__assistantRateBuckets ||= new Map());

export function rateLimited(req, { route, max, windowMs = 60_000 }) {
  const key = `${route}:${clientIp(req)}`;
  const now = Date.now();
  const record = buckets.get(key);

  if (!record || now - record.start > windowMs) {
    buckets.set(key, { start: now, count: 1 });
    return false;
  }
  record.count += 1;

  if (buckets.size > 1000) {
    for (const [k, v] of buckets) {
      if (now - v.start > windowMs) buckets.delete(k);
    }
  }
  return record.count > max;
}

/**
 * Allows same-origin requests, plus anything listed in ALLOWED_ORIGINS.
 *
 * A request with no Origin header is allowed: same-origin GETs, server-side
 * calls and some older browsers omit it, and blocking those would break the
 * site for real visitors. Origin cannot be forged by a browser, so a request
 * carrying someone else's Origin is genuinely cross-site and is refused.
 */
export function originAllowed(req) {
  const origin = req.headers.origin;
  if (!origin) return true;

  let originHost;
  try {
    originHost = new URL(origin).host;
  } catch {
    return false;
  }

  const host = req.headers["x-forwarded-host"] || req.headers.host;
  if (host && originHost === host) return true;

  const allowed = (process.env.ALLOWED_ORIGINS || "")
    .split(",")
    .map((entry) => entry.trim())
    .filter(Boolean)
    .map((entry) => {
      try {
        return new URL(entry.includes("://") ? entry : `https://${entry}`).host;
      } catch {
        return entry;
      }
    });

  return allowed.includes(originHost);
}

/**
 * Runs every check. Returns true when the handler should stop — the response
 * has already been written.
 */
export function rejected(req, res, { route, max = 20 }) {
  if (req.method !== "POST") {
    res.statusCode = 405;
    res.setHeader("Allow", "POST");
    res.end(JSON.stringify({ error: "Method not allowed" }));
    return true;
  }

  if (!originAllowed(req)) {
    console.warn(`[${route}] blocked cross-site origin: ${req.headers.origin}`);
    res.statusCode = 403;
    res.end(JSON.stringify({ error: "Forbidden" }));
    return true;
  }

  let apiKey;
  try {
    apiKey = getApiKey();
  } catch (err) {
    console.error(`[${route}] ${err.message}`);
    res.statusCode = 500;
    res.end(JSON.stringify({ error: "Assistant is misconfigured." }));
    return true;
  }

  if (!apiKey) {
    console.error(`[${route}] OPENAI_API_KEY is not set`);
    res.statusCode = 500;
    res.end(JSON.stringify({ error: "Assistant is not configured." }));
    return true;
  }

  /* The client sends an empty POST on load to boot this function and open the
     connection. Answer it immediately: the lambda is now warm, and nothing
     upstream was called, so it costs nothing. */
  if (req.headers["content-length"] === "2") {
    res.statusCode = 204;
    res.end();
    return true;
  }

  if (rateLimited(req, { route, max })) {
    res.statusCode = 429;
    res.setHeader("Retry-After", "60");
    res.end(JSON.stringify({ error: "Too many requests. Please wait a moment." }));
    return true;
  }

  return false;
}

/** Reads a JSON body with a hard size cap.
 *  The client sends the whole knowledge base and persona on every turn
 *  (~21 KB today and growing as the portfolio does), so this ceiling has to
 *  stay comfortably above that. Too low and the request is cut off mid-body,
 *  which surfaces as the connection closing with no reply at all. */
export function readJson(req, maxBytes = 262_144) {
  if (req.body) {
    return Promise.resolve(typeof req.body === "string" ? JSON.parse(req.body) : req.body);
  }
  return new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", (chunk) => {
      raw += chunk;
      if (raw.length > maxBytes) {
        reject(Object.assign(new Error("payload too large"), { tooLarge: true }));
        req.destroy();
      }
    });
    req.on("end", () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch (err) {
        reject(err);
      }
    });
    req.on("error", reject);
  });
}
