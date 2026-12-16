import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Bot, CalendarCheck, CircleDollarSign, Users, Zap } from "lucide-react";
import { siteCopy } from "@/data/site";
import { useSite } from "@/lib/site-context";
import { cn } from "@/lib/utils";

const kpiIcons = [CircleDollarSign, Users, Zap];
const feedIcons = [Bot, CalendarCheck, Zap];

export function DashboardPreview() {
  const { locale, theme } = useSite();
  const copy = siteCopy[locale].hero;
  const [activeTabId, setActiveTabId] = useState<"ops" | "ai" | "clinic">("ops");
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);

  const activeTab = copy.tabs.find((t) => t.id === activeTabId) ?? copy.tabs[0]!;

  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
      className="relative mx-auto w-full max-w-5xl"
    >
      {/* Subtle ambient glow */}
      <div
        className="pointer-events-none absolute -inset-x-10 -top-8 bottom-0 animate-pulse-glow blur-3xl"
        style={{ backgroundImage: "var(--gradient-mesh)" }}
        aria-hidden="true"
      />

      <div className="glass relative overflow-hidden rounded-2xl p-2 sm:rounded-3xl sm:p-3">
        <div
          className="pointer-events-none absolute inset-x-12 top-0 h-px opacity-80"
          style={{ backgroundImage: "var(--gradient-brand)" }}
          aria-hidden="true"
        />

        <div className="rounded-xl border border-border bg-background/80 sm:rounded-2xl">
          {/* Window header + interactive module switcher */}
          <div className="flex flex-wrap items-center gap-3 border-b border-border px-4 py-3">
            <div className="flex items-center gap-1.5">
              <span className="size-2.5 rounded-full bg-destructive/75" />
              <span className="size-2.5 rounded-full bg-amber-400/75" />
              <span className="size-2.5 rounded-full bg-accent/80" />
            </div>

            <div className="hidden min-w-0 items-center gap-2 lg:flex">
              <span className="truncate rounded-md border border-border bg-secondary/60 px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
                {copy.previewUrl}
              </span>
            </div>

            <div
              className="flex flex-wrap items-center gap-1 rounded-xl border border-border bg-card/70 p-0.5 sm:ml-auto"
              role="tablist"
              aria-label="Preview modules"
            >
              {copy.tabs.map((tab) => {
                const selected = tab.id === activeTab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => {
                      setHoveredBar(null);
                      setActiveTabId(tab.id);
                    }}
                    className={cn(
                      "relative cursor-pointer rounded-lg px-2.5 py-1 text-xs font-medium transition-colors",
                      selected
                        ? "text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {selected ? (
                      <motion.span
                        layoutId="hero-preview-tab"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-lg bg-primary shadow-sm"
                      />
                    ) : null}
                    <span className="relative">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <span className="hidden items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-accent sm:inline-flex">
              <span className="size-1.5 animate-pulse rounded-full bg-accent" />
              {copy.liveLabel}
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${locale}-${activeTab.id}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 gap-3 p-3 sm:p-4 lg:grid-cols-[1fr_280px]"
            >
              <div className="space-y-3">
                {/* KPI Row */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {activeTab.kpis.map((kpi, i) => {
                    const Icon = kpiIcons[i] ?? Zap;
                    return (
                      <motion.div
                        key={kpi.label}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.05, duration: 0.35 }}
                        className="rounded-xl border border-border bg-card/65 p-3.5 transition-colors hover:border-primary/35"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] text-muted-foreground">{kpi.label}</span>
                          <Icon className="size-3.5 text-primary" />
                        </div>
                        <p className="mt-2 font-mono text-xl font-semibold tracking-tight">
                          {kpi.value}
                        </p>
                        <span className="mt-1 inline-flex items-center gap-1 font-mono text-[11px] text-accent">
                          <ArrowUpRight className="size-3" />
                          {kpi.delta}
                        </span>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Interactive Bar Chart (with architectural baseline grid in Daylight mode) */}
                <div className="relative rounded-xl border border-border bg-card/75 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium">{activeTab.chartTitle}</p>
                      <span className="hidden rounded border border-border bg-secondary/60 px-1.5 py-0.5 font-mono text-[9px] uppercase text-muted-foreground sm:inline">
                        {theme === "dark" ? "Telemetry" : "Blueprint"}
                      </span>
                    </div>
                    <span className="rounded-md border border-border/80 bg-background/80 px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
                      {hoveredBar !== null
                        ? `W${hoveredBar + 1}: ${activeTab.bars[hoveredBar]}%`
                        : activeTab.chartPeriod}
                    </span>
                  </div>
                  <div className="relative mt-5 flex h-36 items-end gap-1.5 sm:gap-2">
                    {theme === "light" ? (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 flex flex-col justify-between"
                      >
                        <span className="border-b border-dashed border-border/80" />
                        <span className="border-b border-dashed border-border/80" />
                        <span className="border-b border-dashed border-border/80" />
                        <span className="border-b border-border" />
                      </div>
                    ) : null}
                    {activeTab.bars.map((h, i) => (
                      <div
                        key={i}
                        onMouseEnter={() => setHoveredBar(i)}
                        onMouseLeave={() => setHoveredBar(null)}
                        className="group relative flex h-full flex-1 items-end"
                      >
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: `${h}%` }}
                          transition={{
                            delay: i * 0.025,
                            duration: 0.5,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className={cn(
                            "w-full transition-all duration-200",
                            theme === "dark"
                              ? "rounded-t-[5px]"
                              : "rounded-t-[3px] border-t-2 border-primary",
                            hoveredBar === i && "ring-1 ring-primary/60",
                          )}
                          style={{
                            backgroundImage:
                              "linear-gradient(180deg, var(--color-primary), color-mix(in oklab, var(--color-accent) 65%, transparent))",
                            opacity:
                              hoveredBar === null
                                ? 0.45 + (i / activeTab.bars.length) * 0.55
                                : hoveredBar === i
                                  ? 1
                                  : 0.32,
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Sidebar */}
              <div className="space-y-3">
                <div className="rounded-xl border border-border bg-card/65 p-4">
                  <p className="text-sm font-medium">{activeTab.feedTitle}</p>
                  <div className="mt-3 space-y-3">
                    {activeTab.feed.map((item, i) => {
                      const Icon = feedIcons[i] ?? Bot;
                      return (
                        <motion.div
                          key={item.text}
                          initial={{ opacity: 0, x: 8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.06 + i * 0.06, duration: 0.35 }}
                          className="flex items-start gap-2.5"
                        >
                          <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-md border border-border bg-secondary/70">
                            <Icon className="size-3 text-primary" />
                          </span>
                          <div className="min-w-0">
                            <p className="text-[12px] leading-snug text-foreground/85">
                              {item.text}
                            </p>
                            <span className="font-mono text-[10px] text-muted-foreground/70">
                              {item.time}
                            </span>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>

                <div className="rounded-xl border border-border bg-card/65 p-4">
                  <p className="text-sm font-medium">{activeTab.healthTitle}</p>
                  {activeTab.health.map((row, i) => (
                    <div key={row.label} className="mt-3">
                      <div className="flex justify-between text-[11px] text-muted-foreground">
                        <span>{row.label}</span>
                        <span className="font-mono text-foreground/90">{row.value}%</span>
                      </div>
                      <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-secondary">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${row.value}%` }}
                          transition={{
                            delay: 0.1 + i * 0.06,
                            duration: 0.65,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="h-full rounded-full"
                          style={{ backgroundImage: "var(--gradient-brand)" }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Compact corner telemetry chip */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.75, duration: 0.55 }}
        className="glass absolute -right-4 -bottom-5 hidden animate-float items-center gap-3 rounded-2xl px-4 py-2.5 xl:flex"
      >
        <span className="size-2 animate-pulse rounded-full bg-accent shadow-[0_0_10px_var(--color-accent)]" />
        <div>
          <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
            {copy.floatingRightLabel}
          </p>
          <p className="font-mono text-base font-semibold text-foreground">
            {copy.floatingRightValue}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
