import { createFileRoute } from "@tanstack/react-router";
import { LocalePage } from "@/components/site/locale-page";
import { buildLocaleHead } from "@/lib/seo";

export const Route = createFileRoute("/ru")({
  head: () => buildLocaleHead("ru", "/ru"),
  component: LocalePage,
});
