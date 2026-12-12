import { useLocation } from "@tanstack/react-router";
import { LandingPage } from "@/components/site/landing-page";
import type { Locale } from "@/lib/site-context";

function localeFromPath(pathname: string): Locale {
  if (pathname === "/ru" || pathname.startsWith("/ru/")) return "ru";
  if (pathname === "/uz" || pathname.startsWith("/uz/")) return "uz";
  return "en";
}

// One shared component for "/", "/en", "/ru" and "/uz": because every locale route renders
// this same component, React keeps the page mounted when the language changes.
export function LocalePage() {
  const pathname = useLocation({ select: (location) => location.pathname });
  return <LandingPage initialLocale={localeFromPath(pathname)} />;
}
