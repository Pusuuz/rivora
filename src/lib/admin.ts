import { createServerFn } from "@tanstack/react-start";
import { getRequestHeader, setResponseHeader } from "@tanstack/react-start/server";
import { z } from "zod";
import {
  checkRateLimit,
  clearRateLimit,
  getClientIp,
  isHttpsRequest,
  isSameOriginRequest,
  safeEqual,
  signAdminSession,
  verifyAdminSession,
  verifyTurnstileToken,
} from "./security";

const LEAD_STATUSES = ["new", "contacted", "in_progress", "completed"] as const;

type LeadStatus = (typeof LEAD_STATUSES)[number];

export type AdminLead = {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string | null;
  message: string;
  status: LeadStatus;
  created_at: string;
};

const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7;

function getEnv(name: string): string | null {
  const value = process.env[name];
  return value && value.length > 0 ? value : null;
}

function getAdminCookie(): string | null {
  const cookieHeader = getRequestHeader("cookie");
  if (!cookieHeader) {
    return null;
  }

  for (const cookie of cookieHeader.split(";")) {
    const [name, ...valueParts] = cookie.trim().split("=");
    if (name !== "rivora_admin") {
      continue;
    }
    const value = valueParts.join("=");
    if (!value) {
      return null;
    }
    try {
      return decodeURIComponent(value);
    } catch {
      return null;
    }
  }

  return null;
}

async function isAdminAuthenticated(): Promise<boolean> {
  const sessionSecret = getEnv("RIVORA_ADMIN_SESSION_SECRET");
  if (!sessionSecret) {
    return false;
  }
  const cookie = getAdminCookie();
  if (!cookie) {
    return false;
  }
  return verifyAdminSession(cookie, sessionSecret);
}

function setAdminCookie(value: string, maxAge: number) {
  const secure = isHttpsRequest() ? "; Secure" : "";
  const encodedValue = encodeURIComponent(value);

  setResponseHeader(
    "Set-Cookie",
    `rivora_admin=${encodedValue}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${maxAge}${secure}`,
  );
}

function getSupabaseConfig() {
  const url = getEnv("SUPABASE_URL");
  const secretKey = getEnv("SUPABASE_SECRET_KEY");

  if (!url || !secretKey) {
    return null;
  }

  return {
    baseUrl: `${url}/rest/v1`,
    headers: {
      apikey: secretKey,
      Authorization: `Bearer ${secretKey}`,
      "Content-Type": "application/json",
    },
  };
}

export const adminLogin = createServerFn({ method: "POST" })
  .validator(
    z.object({
      password: z.string().min(1).max(200),
      turnstileToken: z.string().max(2048).optional(),
    }),
  )
  .handler(async ({ data }) => {
    if (!isSameOriginRequest()) {
      return { success: false, error: "Invalid request origin" };
    }

    const ip = getClientIp();
    const rate = await checkRateLimit("admin_login", ip, 5, 15 * 60 * 1000);
    if (!rate.allowed) {
      return {
        success: false,
        error: `Too many login attempts. Try again in ${Math.ceil(rate.retryAfterSec / 60)} min.`,
      };
    }

    const turnstileOk = await verifyTurnstileToken(data.turnstileToken, ip);
    if (!turnstileOk) {
      return {
        success: false,
        error: "Verification failed. Please reload and try again.",
      };
    }

    const adminPassword = getEnv("RIVORA_ADMIN_PASSWORD");
    const sessionSecret = getEnv("RIVORA_ADMIN_SESSION_SECRET");

    if (!adminPassword || !sessionSecret) {
      return {
        success: false,
        error: "Admin authentication is not configured on the server.",
      };
    }

    if (!safeEqual(data.password, adminPassword)) {
      return {
        success: false,
        error: "Invalid password",
      };
    }

    clearRateLimit("admin_login", ip);

    const token = await signAdminSession(sessionSecret, SESSION_TTL_SECONDS * 1000);
    setAdminCookie(token, SESSION_TTL_SECONDS);

    return {
      success: true,
    };
  });

export const adminLogout = createServerFn({ method: "POST" }).handler(async () => {
  if (!isSameOriginRequest()) {
    return { success: false };
  }
  setAdminCookie("", 0);
  return { success: true };
});

export const getAdminLeads = createServerFn({ method: "GET" }).handler(async () => {
  if (!(await isAdminAuthenticated())) {
    return {
      success: false,
      authenticated: false,
      leads: [] as AdminLead[],
    };
  }

  const sb = getSupabaseConfig();
  if (!sb) {
    return {
      success: false,
      authenticated: true,
      leads: [] as AdminLead[],
      error: "Supabase is not configured on the server.",
    };
  }

  try {
    const response = await fetch(
      `${sb.baseUrl}/leads?select=id,name,company,email,phone,message,status,created_at&order=created_at.desc`,
      {
        method: "GET",
        headers: sb.headers,
        signal: AbortSignal.timeout(8000),
      },
    );

    if (!response.ok) {
      const error = await response.text();
      console.error("Supabase admin error:", error);
      return {
        success: false,
        authenticated: true,
        leads: [] as AdminLead[],
        error: "Failed to load leads",
      };
    }

    const leads = (await response.json()) as AdminLead[];
    return {
      success: true,
      authenticated: true,
      leads,
    };
  } catch (error) {
    console.error("Supabase admin fetch error:", error);
    return {
      success: false,
      authenticated: true,
      leads: [] as AdminLead[],
      error: "Network error while loading leads",
    };
  }
});

export const updateLeadStatus = createServerFn({ method: "POST" })
  .validator(
    z.object({
      id: z.string().uuid(),
      status: z.enum(LEAD_STATUSES),
    }),
  )
  .handler(async ({ data }) => {
    if (!isSameOriginRequest() || !(await isAdminAuthenticated())) {
      return { success: false, error: "Unauthorized" };
    }

    const sb = getSupabaseConfig();
    if (!sb) {
      return { success: false, error: "Supabase is not configured" };
    }

    try {
      const response = await fetch(`${sb.baseUrl}/leads?id=eq.${encodeURIComponent(data.id)}`, {
        method: "PATCH",
        headers: {
          ...sb.headers,
          Prefer: "return=minimal",
        },
        body: JSON.stringify({ status: data.status }),
        signal: AbortSignal.timeout(8000),
      });

      if (!response.ok) {
        const error = await response.text();
        console.error("Supabase status update error:", error);
        return { success: false, error: "Failed to update status" };
      }

      return { success: true };
    } catch (error) {
      console.error("Supabase update fetch error:", error);
      return { success: false, error: "Network error while updating status" };
    }
  });

export const deleteLead = createServerFn({ method: "POST" })
  .validator(
    z.object({
      id: z.string().uuid(),
    }),
  )
  .handler(async ({ data }) => {
    if (!isSameOriginRequest() || !(await isAdminAuthenticated())) {
      return { success: false, error: "Unauthorized" };
    }

    const sb = getSupabaseConfig();
    if (!sb) {
      return { success: false, error: "Supabase is not configured" };
    }

    try {
      const response = await fetch(`${sb.baseUrl}/leads?id=eq.${encodeURIComponent(data.id)}`, {
        method: "DELETE",
        headers: sb.headers,
        signal: AbortSignal.timeout(8000),
      });

      if (!response.ok) {
        const error = await response.text();
        console.error("Supabase delete error:", error);
        return { success: false, error: "Failed to delete lead" };
      }

      return { success: true };
    } catch (error) {
      console.error("Supabase delete fetch error:", error);
      return { success: false, error: "Network error while deleting lead" };
    }
  });
