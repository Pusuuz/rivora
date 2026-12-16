import { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Calculator, Sparkles } from "lucide-react";
import { siteCopy } from "@/data/site";
import { useSite } from "@/lib/site-context";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Section, SectionHeading } from "./section";
import { Reveal } from "./reveal";

export function RoiCalculator() {
  const { locale, selectOfferAndScroll } = useSite();
  const copy = siteCopy[locale].roi;

  const [industryId, setIndustryId] = useState("clinic");
  const [teamSize, setTeamSize] = useState(8);
  const [manualHours, setManualHours] = useState(7);

  const industry = copy.industries.find((item) => item.id === industryId) ?? copy.industries[0]!;

  const hoursSaved = Math.round(teamSize * manualHours * 4.3 * 0.65);
  const monthlySavings = Math.round(hoursSaved * 11 * industry.multiplier);

  const recommendedTier =
    teamSize >= 18 || industryId === "logistics"
      ? "Enterprise"
      : teamSize >= 5 || manualHours >= 5
        ? "Growth"
        : "Launch";

  return (
    <Section id="roi">
      <SectionHeading eyebrow={copy.eyebrow} title={copy.title} description={copy.description} />

      <Reveal className="mt-12">
        <div className="glass relative grid grid-cols-1 gap-8 overflow-hidden rounded-3xl p-6 sm:p-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div
            className="pointer-events-none absolute inset-x-12 top-0 h-px opacity-70"
            style={{ backgroundImage: "var(--gradient-brand)" }}
            aria-hidden="true"
          />

          <div className="space-y-7">
            <div>
              <p className="font-mono text-[11px] font-medium tracking-wider text-muted-foreground uppercase">
                {copy.industryLabel}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {copy.industries.map((item) => {
                  const selected = item.id === industryId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setIndustryId(item.id)}
                      className={cn(
                        "relative cursor-pointer rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm",
                        selected
                          ? "border-primary/50 text-primary-foreground"
                          : "border-border bg-card/50 text-muted-foreground hover:border-white/20 hover:text-foreground",
                      )}
                    >
                      {selected ? (
                        <motion.span
                          layoutId="roi-industry-pill"
                          transition={{ type: "spring", stiffness: 400, damping: 32 }}
                          className="absolute inset-0 rounded-[11px] bg-primary shadow-sm"
                        />
                      ) : null}
                      <span className="relative">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between gap-4">
                <label htmlFor="roi-team" className="text-sm font-medium">
                  {copy.teamSizeLabel}
                </label>
                <span className="rounded-lg border border-border bg-secondary/70 px-2.5 py-1 font-mono text-xs font-semibold text-primary">
                  {teamSize}
                </span>
              </div>
              <input
                id="roi-team"
                type="range"
                min={2}
                max={40}
                value={teamSize}
                onChange={(e) => setTeamSize(Number(e.target.value))}
                className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-secondary accent-primary"
              />
            </div>

            <div>
              <div className="flex items-center justify-between gap-4">
                <label htmlFor="roi-hours" className="text-sm font-medium">
                  {copy.manualHoursLabel}
                </label>
                <span className="rounded-lg border border-border bg-secondary/70 px-2.5 py-1 font-mono text-xs font-semibold text-accent">
                  {manualHours} {copy.hrsUnit}
                </span>
              </div>
              <input
                id="roi-hours"
                type="range"
                min={2}
                max={20}
                value={manualHours}
                onChange={(e) => setManualHours(Number(e.target.value))}
                className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-secondary accent-primary"
              />
            </div>
          </div>

          <div
            className="relative overflow-hidden rounded-2xl border border-primary/30 p-6 sm:p-7"
            style={{ backgroundColor: "var(--surface-code)" }}
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-mono text-xs text-accent">
                <Calculator className="size-3.5" />
                {industry.label}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-primary/40 bg-primary/15 px-2.5 py-0.5 font-mono text-[11px] font-medium text-primary">
                <Sparkles className="size-3" />
                {recommendedTier}
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <div>
                <p className="text-xs text-muted-foreground">{copy.hoursSavedLabel}</p>
                <p className="text-brand-gradient mt-1.5 font-mono text-3xl font-bold tabular-nums tracking-tight">
                  {hoursSaved.toLocaleString()} {copy.hrsUnit}
                  <span className="text-sm font-normal text-muted-foreground">
                    {" "}
                    {copy.perMonth}
                  </span>
                </p>
              </div>

              <div>
                <p className="text-xs text-muted-foreground">{copy.monthlySavingsLabel}</p>
                <p className="mt-1.5 font-mono text-3xl font-bold tabular-nums tracking-tight text-foreground">
                  ${monthlySavings.toLocaleString()}
                  <span className="text-sm font-normal text-muted-foreground">
                    {" "}
                    {copy.perMonth}
                  </span>
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-border bg-card/60 px-4 py-3 text-xs text-muted-foreground">
              {copy.recommendedLabel}:{" "}
              <span className="font-semibold text-primary">{recommendedTier}</span>
            </div>

            <Button
              size="lg"
              className="group mt-6 w-full rounded-xl"
              onClick={() =>
                selectOfferAndScroll(
                  `${recommendedTier} (${industry.label}, ~${hoursSaved} ${copy.hrsUnit}${copy.perMonth})`,
                )
              }
            >
              {copy.cta}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
