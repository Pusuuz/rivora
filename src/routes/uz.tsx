import { createFileRoute } from "@tanstack/react-router";
import { LocalePage } from "@/components/site/locale-page";
import { buildLocaleHead } from "@/lib/seo";

export const Route = createFileRoute("/uz")({
  head: () => buildLocaleHead("uz", "/uz"),
  component: LocalePage,
});
