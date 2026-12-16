import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { serviceIcons, siteCopy } from "@/data/site";
import { useSite, type Locale } from "@/lib/site-context";
import { handleSpotlightMove } from "@/lib/spotlight";
import { cn } from "@/lib/utils";
import { Section } from "./section";
import { Reveal } from "./reveal";

type FilterId = "all" | "ai" | "core" | "infra";

const filterLabels: Record<Locale, Array<{ id: FilterId; label: string }>> = {
  en: [
    { id: "all", label: "All (10)" },
    { id: "ai", label: "AI & Bots" },
    { id: "core", label: "CRM / ERP / HR" },
    { id: "infra", label: "Web & Cloud" },
  ],
  ru: [
    { id: "all", label: "Все (10)" },
    { id: "ai", label: "AI и Боты" },
    { id: "core", label: "CRM / ERP / HR" },
    { id: "infra", label: "Web и Облако" },
  ],
  uz: [
    { id: "all", label: "Barchasi (10)" },
    { id: "ai", label: "AI va Botlar" },
    { id: "core", label: "CRM / ERP / HR" },
    { id: "infra", label: "Web va Bulut" },
  ],
};

// Maps index 0..9 of copy.items to category + package slug
const serviceMeta: Array<{ cat: Exclude<FilterId, "all">; pkg: string }> = [
  { cat: "ai", pkg: "@rivora/ai-agent" },
  { cat: "core", pkg: "@rivora/crm-erp" },
  { cat: "ai", pkg: "@rivora/telegram" },
  { cat: "infra", pkg: "@rivora/web" },
  { cat: "core", pkg: "@rivora/warehouse" },
  { cat: "core", pkg: "@rivora/people-ops" },
  { cat: "core", pkg: "@rivora/telemetry" },
  { cat: "ai", pkg: "@rivora/workflows" },
  { cat: "infra", pkg: "@rivora/api-bridge" },
  { cat: "infra", pkg: "@rivora/cloud" },
];

export function Services() {
  const { locale, selectOfferAndScroll } = useSite();
  const copy = siteCopy[locale].services;
  const filters = filterLabels[locale];
  const [activeFilter, setActiveFilter] = useState<FilterId>("all");

  const entries = copy.items
    .map((item, idx) => ({
      item,
      idx,
      Icon: serviceIcons[idx] ?? serviceIcons[0]!,
      meta: serviceMeta[idx] ?? { cat: "core" as const, pkg: "@rivora/module" },
    }))
    .filter((entry) => activeFilter === "all" || entry.meta.cat === activeFilter);

  return (
    <Section id="services">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
        {/* Sticky Editorial Left Rail */}
        <div className="lg:sticky lg:top-28">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-secondary/50 px-3.5 py-1 font-mono text-[11px] font-medium tracking-wider text-muted-foreground uppercase">
              <span className="size-1.5 rounded-full bg-primary shadow-[0_0_8px_var(--color-primary)]" />
              {copy.eyebrow}
            </span>

            <h2 className="text-gradient mt-5 text-3xl font-bold tracking-tight text-balance sm:text-4xl lg:text-[2.65rem] lg:leading-[1.1]">
              {copy.title}
            </h2>

            <p className="mt-4 text-base leading-relaxed text-muted-foreground text-pretty">
              {copy.description}
            </p>

            {/* Category filter pills */}
            <div className="mt-7 flex flex-wrap gap-2">
              {filters.map((f) => {
                const selected = f.id === activeFilter;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setActiveFilter(f.id)}
                    className={cn(
                      "relative cursor-pointer rounded-xl border px-3.5 py-2 font-mono text-xs transition-colors",
                      selected
                        ? "border-primary/50 text-primary-foreground"
                        : "border-border bg-card/50 text-muted-foreground hover:border-primary/35 hover:text-foreground",
                    )}
                  >
                    {selected ? (
                      <motion.span
                        layoutId="services-filter-pill"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                        className="absolute inset-0 rounded-[11px] bg-primary"
                      />
                    ) : null}
                    <span className="relative">{f.label}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Right Architectural Grid */}
        <motion.div layout className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {entries.map(({ item, idx, Icon, meta }) => (
              <motion.article
                layout
                key={meta.pkg}
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                onPointerMove={handleSpotlightMove}
                onClick={() => selectOfferAndScroll(item.title)}
                className={cn(
                  "glass glass-hover spotlight-card group relative flex cursor-pointer flex-col justify-between rounded-2xl p-5 sm:p-6",
                  item.featured && "border-primary/30 bg-card/60",
                )}
              >
                {item.featured ? (
                  <div
                    className="pointer-events-none absolute inset-x-0 top-0 h-px opacity-80"
                    style={{ backgroundImage: "var(--gradient-brand)" }}
                    aria-hidden="true"
                  />
                ) : null}

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-muted-foreground/60">
                      {String(idx + 1).padStart(2, "0")}
                    </span>

                    <span className="rounded-md border border-border bg-background/60 px-2 py-0.5 font-mono text-[10px] text-accent">
                      {meta.pkg}
                    </span>
                  </div>

                  <div className="mt-4 flex items-center gap-3">
                    <span
                      className={cn(
                        "grid size-10 shrink-0 place-items-center rounded-xl border border-border bg-secondary/55 transition-colors group-hover:border-primary/45",
                        item.featured && "border-primary/30 bg-primary/12",
                      )}
                    >
                      <Icon className="size-4.5 text-primary" />
                    </span>

                    <h3 className="text-base font-semibold tracking-tight">{item.title}</h3>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-border/60 pt-3">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    {item.tag}
                  </span>
                  <ArrowUpRight className="size-3.5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </Section>
  );
}
