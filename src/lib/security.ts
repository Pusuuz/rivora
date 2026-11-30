import { getRequestHeader } from "@tanstack/react-start/server";
import {
  checkMemoryRateLimit,
  clearMemoryRateLimit,
  csvEscape,
  safeEqual,
  sanitizeSingleLine,
  signAdminSession,
  stripControlChars,
  verifyAdminSession,
} from "./security-core";

export {
  clearMemoryRateLimit as clearRateLimit,
  csvEscape,
  safeEqual,
  sanitizeSingleLine,
  signAdminSession,
  stripControlChars,
  verifyAdminSession,
};

/**
 * Extracts client IP. Behind Cloudflare, CF-Connecting-IP is authoritative and
 * cannot be spoofed by client X-Forwarded-For headers.
 */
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

/**
 * Distributed rate limiter using Upstash Redis REST API when configured,
 * falling back to bounded in-memory sliding window for local development.
 */
export async function checkRateLimit(
  bucketName: string,
  key: string,
  limit: number,
  windowMs: number,
): Promise<{ allowed: boolean; retryAfterSec: number }> {
  const upstashUrl = process.env["UPSTASH_REDIS_REST_URL"];
  const upstashToken = process.env["UPSTASH_REDIS_REST_TOKEN"];

  if (upstashUrl && upstashToken) {
    const windowSec = Math.max(1, Math.ceil(windowMs / 1000));
    const redisKey = `rl:${bucketName}:${key}`;

    try {
      const res = await fetch(`${upstashUrl}/pipeline`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${upstashToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify([
          ["INCR", redisKey],
          ["EXPIRE", redisKey, windowSec, "NX"],
          ["TTL", redisKey],
        ]),
        signal: AbortSignal.timeout(2000),
      });

      if (res.ok) {
        const data = (await res.json()) as Array<{ result?: number }>;
        const count = Number(data[0]?.result ?? 1);
        const ttl = Math.max(1, Number(data[2]?.result ?? windowSec));
        if (count > limit) {
          return { allowed: false, retryAfterSec: ttl };
        }
        return { allowed: true, retryAfterSec: 0 };
      }
    } catch (err) {
      console.warn("Distributed rate-limit check failed, using memory fallback:", err);
    }
  }

  return checkMemoryRateLimit(bucketName, key, limit, windowMs);
}

/**
 * Verifies a Cloudflare Turnstile response token when TURNSTILE_SECRET_KEY is configured.
 */
export async function verifyTurnstileToken(
  token: string | undefined,
  remoteIp: string,
): Promise<boolean> {
  const secret = process.env["TURNSTILE_SECRET_KEY"];
  if (!secret) {
    return true;
  }

  if (!token || token.trim().length === 0) {
    return false;
  }

  try {
    const formData = new URLSearchParams();
    formData.set("secret", secret);
    formData.set("response", token.trim());
    if (remoteIp !== "unknown") {
      formData.set("remoteip", remoteIp);
    }

    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: formData.toString(),
      signal: AbortSignal.timeout(4000),
    });

    if (!res.ok) return false;
    const payload = (await res.json()) as { success?: boolean };
    return payload.success === true;
  } catch (err) {
    console.error("Turnstile verification error:", err);
    return false;
  }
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
