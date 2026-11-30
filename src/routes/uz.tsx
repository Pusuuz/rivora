import { createFileRoute } from "@tanstack/react-router";
import { LandingPage } from "@/components/site/landing-page";
import { buildLocaleHead } from "@/lib/seo";

export const Route = createFileRoute("/uz")({
  head: () => buildLocaleHead("uz", "/uz"),
  component: () => <LandingPage initialLocale="uz" />,
});
