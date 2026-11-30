import { createFileRoute } from "@tanstack/react-router";
import { LandingPage } from "@/components/site/landing-page";
import { buildLocaleHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => buildLocaleHead("en", "/"),
  component: () => <LandingPage initialLocale="en" />,
});
