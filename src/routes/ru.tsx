import { createFileRoute } from "@tanstack/react-router";
import { LandingPage } from "@/components/site/landing-page";
import { buildLocaleHead } from "@/lib/seo";

export const Route = createFileRoute("/ru")({
  head: () => buildLocaleHead("ru", "/ru"),
  component: () => <LandingPage initialLocale="ru" />,
});
