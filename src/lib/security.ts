import { getRequestHeader } from "@tanstack/react-start/server";

type RateBucket = Map<string, { count: number; resetAt: number }>;

const buckets = new Map<string, RateBucket>();
const MAX_KEYS_PER_BUCKET = 2000;

export function getClientIp(): string {
  const cfIp = getRequestHeader("cf-connecting-ip");
  if (cfIp) return cfIp.trim();

  const realIp = getRequestHeader("x-real-ip");
  if (realIp) return realIp.trim();

  const forwarded = getRequestHeader("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }

  return "unknown";
}

export function checkRateLimit(
  bucketName: string,
  key: string,
  limit: number,
  windowMs: number,
): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  let bucket = buckets.get(bucketName);
  if (!bucket) {
    bucket = new Map();
    buckets.set(bucketName, bucket);
  }

  if (bucket.size > MAX_KEYS_PER_BUCKET) {
    for (const [entryKey, entry] of bucket.entries()) {
      if (entry.resetAt <= now) {
        bucket.delete(entryKey);
      }
    }
  }

  const existing = bucket.get(key);
  if (!existing || existing.resetAt <= now) {
    bucket.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfterSec: 0 };
  }

  if (existing.count >= limit) {
    return {
      allowed: false,
      retryAfterSec: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    };
  }

  existing.count += 1;
  return { allowed: true, retryAfterSec: 0 };
}

export function clearRateLimit(bucketName: string, key: string) {
  buckets.get(bucketName)?.delete(key);
}

/**
 * Verifies that state-changing POST requests originate from the same host.
 */
export function isSameOriginRequest(): boolean {
  const fetchSite = getRequestHeader("sec-fetch-site");
  if (fetchSite && fetchSite.toLowerCase() === "cross-site") {
    return false;
  }

  const origin = getRequestHeader("origin");
  if (!origin) {
    return true;
  }

  const host = (getRequestHeader("x-forwarded-host") || getRequestHeader("host") || "").trim();
  if (!host) {
    return true;
  }

  try {
    const originHost = new URL(origin).host;
    return originHost.toLowerCase() === host.toLowerCase();
  } catch {
    return false;
  }
}

export function isHttpsRequest(): boolean {
  const proto = getRequestHeader("x-forwarded-proto");
  if (proto) {
    return proto.split(",")[0]?.trim().toLowerCase() === "https";
  }

  const origin = getRequestHeader("origin");
  if (origin && origin.startsWith("https://")) {
    return true;
  }

  return false;
}

/**
 * Strips CR/LF and control characters from single-line inputs to prevent
 * header/log/message injection.
 */
export function stripControlChars(value: string, allowNewlines = false): string {
  let out = "";
  for (let i = 0; i < value.length; i++) {
    const code = value.charCodeAt(i);
    const isNewline = code === 10 || code === 13;
    if ((code < 32 && !(allowNewlines && isNewline)) || code === 127) {
      out += allowNewlines ? "" : " ";
    } else {
      out += value[i];
    }
  }
  return out;
}

export function sanitizeSingleLine(value: string): string {
  return stripControlChars(value, false).replace(/\s+/g, " ").trim();
}

export function safeEqual(a: string, b: string): boolean {
  const enc = new TextEncoder();
  const bufA = enc.encode(a);
  const bufB = enc.encode(b);
  const maxLen = Math.max(bufA.length, bufB.length);
  let diff = bufA.length ^ bufB.length;

  for (let i = 0; i < maxLen; i++) {
    diff |= (bufA[i] ?? 0) ^ (bufB[i] ?? 0);
  }

  return diff === 0;
}

function toBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(str: string): Uint8Array | null {
  try {
    const padded = str.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((str.length + 3) % 4);
    const binary = atob(padded);
    const out = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      out[i] = binary.charCodeAt(i);
    }
    return out;
  } catch {
    return null;
  }
}

async function importHmacKey(secret: string, usage: "sign" | "verify"): Promise<CryptoKey> {
  return globalThis.crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(`rivora-session-key:${secret}`),
    { name: "HMAC", hash: "SHA-256" },
    false,
    [usage],
  );
}

/**
 * Issues an HMAC-SHA256 signed, expiring session token.
 */
export async function signAdminSession(secret: string, ttlMs: number): Promise<string> {
  const nonceBytes = new Uint8Array(16);
  globalThis.crypto.getRandomValues(nonceBytes);

  const payload = JSON.stringify({
    v: 1,
    exp: Date.now() + ttlMs,
    n: toBase64Url(nonceBytes),
  });

  const payloadEncoded = toBase64Url(new TextEncoder().encode(payload));
  const key = await importHmacKey(secret, "sign");
  const signature = await globalThis.crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(payloadEncoded),
  );

  return `${payloadEncoded}.${toBase64Url(new Uint8Array(signature))}`;
}

export async function verifyAdminSession(token: string, secret: string): Promise<boolean> {
  const parts = token.split(".");
  if (parts.length !== 2) return false;

  const [payloadEncoded, sigEncoded] = parts;
  if (!payloadEncoded || !sigEncoded) return false;

  const sigBytes = fromBase64Url(sigEncoded);
  if (!sigBytes) return false;

  try {
    const key = await importHmacKey(secret, "verify");
    const sigBuffer = new Uint8Array(sigBytes).buffer;
    const valid = await globalThis.crypto.subtle.verify(
      "HMAC",
      key,
      sigBuffer,
      new TextEncoder().encode(payloadEncoded),
    );
    if (!valid) return false;

    const payloadBytes = fromBase64Url(payloadEncoded);
    if (!payloadBytes) return false;

    const parsed = JSON.parse(new TextDecoder().decode(payloadBytes)) as {
      v?: unknown;
      exp?: unknown;
    };
    return parsed.v === 1 && typeof parsed.exp === "number" && parsed.exp > Date.now();
  } catch {
    return false;
  }
}
