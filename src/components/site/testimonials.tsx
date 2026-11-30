import { ArrowRight } from "lucide-react";
import { siteCopy } from "@/data/site";
import { useSite } from "@/lib/site-context";
import { handleSpotlightMove } from "@/lib/spotlight";
import { Section, SectionHeading } from "./section";
import { Reveal } from "./reveal";

export function Testimonials() {
  const { locale } = useSite();
  const copy = siteCopy[locale].cases;

  return (
    <Section id="cases">
      <SectionHeading eyebrow={copy.eyebrow} title={copy.title} description={copy.description} />

      <div className="mt-14 grid gap-4 md:grid-cols-2">
        {copy.items.map((item, i) => (
          <Reveal key={item.title} delay={i * 0.06}>
            <article
              onPointerMove={handleSpotlightMove}
              className="glass glass-hover spotlight-card flex h-full flex-col justify-between rounded-2xl p-6 sm:p-7"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-primary">
                      {item.sector}
                    </p>
                    <h3 className="mt-2 text-lg font-semibold tracking-tight">{item.title}</h3>
                  </div>

                  <div className="shrink-0 rounded-xl border border-accent/30 bg-accent/10 px-3 py-1.5 text-right">
                    <p className="font-mono text-lg font-bold leading-none text-accent">
                      {item.metric}
                    </p>
                    <p className="mt-1 text-[10px] text-muted-foreground">{item.metricLabel}</p>
                  </div>
                </div>

                <div className="mt-5 space-y-3">
                  <div className="rounded-xl border border-border/80 bg-background/50 p-3.5">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      {copy.beforeLabel}
                    </span>
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                      {item.before}
                    </p>
                  </div>

                  <div className="rounded-xl border border-primary/25 bg-primary/[0.06] p-3.5">
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-accent">
                      <ArrowRight className="size-3" />
                      {copy.afterLabel}
                    </span>
                    <p className="mt-1 text-xs leading-relaxed text-foreground/90 sm:text-sm">
                      {item.solution}
                    </p>
                  </div>
                </div>
              </div>

              <p className="mt-4 text-xs font-medium text-muted-foreground">{item.impact}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
