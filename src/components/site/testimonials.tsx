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

      <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2">
        {copy.items.map((item, i) => (
          <Reveal key={item.title} delay={i * 0.06}>
            <article
              onPointerMove={handleSpotlightMove}
              className="glass glass-hover spotlight-card flex h-full flex-col justify-between rounded-2xl p-6 sm:p-7"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-primary">
                      {item.sector}
                    </p>
                    <h3 className="mt-2 text-lg font-semibold tracking-tight">{item.title}</h3>
                  </div>

                  <div className="shrink-0 rounded-xl border border-primary/35 bg-primary/10 px-3 py-1.5 text-right">
                    <p className="font-mono text-sm font-bold leading-none text-primary sm:text-lg">
                      {item.metric}
                    </p>
                    <p className="mt-1 text-[10px] text-muted-foreground">{item.metricLabel}</p>
                  </div>
                </div>

                {/* Code-diff style Before / After comparison */}
                <div
                  className="mt-5 overflow-hidden rounded-xl border border-border font-mono text-xs"
                  style={{ backgroundColor: "var(--surface-code)" }}
                >
                  <div className="border-b border-border/80 border-l-2 border-l-rose-500/70 bg-rose-500/[0.06] px-3.5 py-2.5">
                    <span className="text-[10px] uppercase tracking-wider text-rose-500">
                      - {copy.beforeLabel}
                    </span>
                    <p className="mt-1 font-sans text-xs leading-relaxed text-muted-foreground sm:text-sm">
                      {item.before}
                    </p>
                  </div>

                  <div className="border-l-2 border-l-accent bg-accent/[0.06] px-3.5 py-2.5">
                    <span className="text-[10px] uppercase tracking-wider text-accent">
                      + {copy.afterLabel}
                    </span>
                    <p className="mt-1 font-sans text-xs leading-relaxed text-foreground/95 sm:text-sm">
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
