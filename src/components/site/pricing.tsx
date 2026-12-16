import { Check } from "lucide-react";
import { siteCopy } from "@/data/site";
import { useSite } from "@/lib/site-context";
import { handleSpotlightMove } from "@/lib/spotlight";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Section, SectionHeading } from "./section";
import { Reveal } from "./reveal";

export function Pricing() {
  const { locale, selectOfferAndScroll } = useSite();
  const copy = siteCopy[locale].pricing;

  return (
    <Section id="pricing">
      <SectionHeading eyebrow={copy.eyebrow} title={copy.title} description={copy.description} />

      <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-3 lg:items-start">
        {copy.plans.map((plan, i) => {
          const cardBody = (
            <div
              onPointerMove={handleSpotlightMove}
              className={cn(
                "spotlight-card relative h-full rounded-[23px] p-7 transition-colors",
                plan.featured ? "lg:pb-10" : "glass",
              )}
              style={plan.featured ? { backgroundColor: "var(--surface-featured)" } : undefined}
            >
              {plan.featured ? (
                <span
                  className="mb-4 inline-block rounded-full px-3 py-1 font-mono text-[11px] font-semibold text-primary-foreground"
                  style={{ backgroundImage: "var(--gradient-brand)" }}
                >
                  {copy.popularBadge}
                </span>
              ) : null}

              <h3 className="font-mono text-xs font-medium tracking-wider text-muted-foreground uppercase">
                {plan.name}
              </h3>

              <p className="mt-4 flex items-baseline gap-2">
                <span className="font-display text-4xl font-bold tracking-tight">{plan.price}</span>
                <span className="text-xs text-muted-foreground">{plan.cadence}</span>
              </p>

              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {plan.description}
              </p>

              <Button
                type="button"
                className="mt-6 h-11 w-full rounded-xl"
                variant={plan.featured ? "default" : "outline"}
                onClick={() => selectOfferAndScroll(`${plan.name} (${plan.price})`)}
              >
                {plan.cta}
              </Button>

              <ul className="mt-7 space-y-3">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm text-muted-foreground"
                  >
                    <Check className="mt-0.5 size-4 shrink-0 text-accent" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          );

          return (
            <Reveal key={plan.id} delay={i * 0.07} className={cn(plan.featured && "lg:-mt-4")}>
              {plan.featured ? (
                <div
                  className="relative overflow-hidden rounded-3xl p-px"
                  style={{ boxShadow: "var(--shadow-glow)" }}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-[120%] animate-spin-slow opacity-70"
                    style={{
                      background:
                        "conic-gradient(from 0deg, transparent 0deg, oklch(0.74 0.175 52) 60deg, oklch(0.79 0.135 202) 130deg, transparent 200deg)",
                    }}
                  />
                  {cardBody}
                </div>
              ) : (
                cardBody
              )}
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
