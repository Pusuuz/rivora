import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import {
  checkRateLimit,
  getClientIp,
  isSameOriginRequest,
  sanitizeSingleLine,
  stripControlChars,
  verifyTurnstileToken,
} from "./security";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Name is too short").max(100),
  company: z.string().trim().min(2, "Company is too short").max(100),
  email: z.string().trim().email("Invalid email").max(160),
  phone: z.string().trim().max(40).optional(),
  message: z.string().trim().min(10, "Message is too short").max(2500),
  consent: z.literal(true, {
    errorMap: () => ({ message: "Consent to data processing is required" }),
  }),
  website: z.string().max(200).optional(),
  turnstileToken: z.string().max(2048).optional(),
});

export const submitContact = createServerFn({ method: "POST" })
  .validator(contactSchema)
  .handler(async ({ data }) => {
    if (!isSameOriginRequest()) {
      return {
        success: false,
        error: "Invalid request origin.",
      };
    }

    // Silent honeypot rejection for automated spam bots
    if (data.website && data.website.trim().length > 0) {
      return { success: true };
    }

    const ip = getClientIp();
    const rate = await checkRateLimit("contact_submit", ip, 5, 10 * 60 * 1000);
    if (!rate.allowed) {
      return {
        success: false,
        error: "Too many requests sent. Please wait a few minutes and try again.",
      };
    }

    const turnstileOk = await verifyTurnstileToken(data.turnstileToken, ip);
    if (!turnstileOk) {
      return {
        success: false,
        error: "Bot verification failed. Please refresh and try again.",
      };
    }

    const name = sanitizeSingleLine(data.name);
    const company = sanitizeSingleLine(data.company);
    const email = sanitizeSingleLine(data.email);
    const phone = data.phone ? sanitizeSingleLine(data.phone) : "";
    const message = stripControlChars(data.message, true).trim();

    const telegramToken = process.env["TELEGRAM_BOT_TOKEN"];
    const telegramChatId = process.env["TELEGRAM_CHAT_ID"];

    const supabaseUrl = process.env["SUPABASE_URL"];
    const supabaseKey = process.env["SUPABASE_SECRET_KEY"] || process.env["SUPABASE_ANON_KEY"];

    if (!supabaseUrl || !supabaseKey) {
      console.error("Supabase environment variables are missing");
      return {
        success: false,
        error: "Server storage is not configured. Please contact madaminochilov08@gmail.com.",
      };
    }

    // 1. Persist lead in Supabase BEFORE attempting external notifications
    try {
      const supabaseResponse = await fetch(`${supabaseUrl}/rest/v1/leads`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
          Prefer: "return=minimal",
        },
        body: JSON.stringify({
          name,
          company,
          email,
          phone: phone || null,
          message,
          status: "new",
          consent_accepted: true,
        }),
        signal: AbortSignal.timeout(8000),
      });

      if (!supabaseResponse.ok) {
        const error = await supabaseResponse.text();
        console.error("Supabase API error:", error);
        return {
          success: false,
          error: "Could not save your request. Please try again.",
        };
      }
    } catch (error) {
      console.error("Supabase fetch error:", error);
      return {
        success: false,
        error: "Network error while saving your request.",
      };
    }

    // 2. Best-effort Telegram notification with strict timeout (never fails user response)
    if (telegramToken && telegramChatId) {
      const text = [
        "🚀 NEW RIVORA LEAD",
        "",
        `👤 Name: ${name}`,
        `🏢 Company: ${company}`,
        `📧 Email: ${email}`,
        `📱 Phone: ${phone || "Not provided"}`,
        "",
        "💬 Request:",
        message,
        "",
        "🌐 New request from website",
      ].join("\n");

      try {
        const telegramResponse = await fetch(
          `https://api.telegram.org/bot${telegramToken}/sendMessage`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              chat_id: telegramChatId,
              text,
            }),
            signal: AbortSignal.timeout(5000),
          },
        );

        if (!telegramResponse.ok) {
          const error = await telegramResponse.text();
          console.error("Telegram API warning (lead saved):", error);
        }
      } catch (error) {
        console.error("Telegram fetch warning (lead saved):", error);
      }
    } else {
      console.warn("Telegram environment variables not set; skipping notification.");
    }

    return {
      success: true,
    };
  });
