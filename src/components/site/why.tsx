import { advantageIcons, siteCopy } from "@/data/site";
import { useSite } from "@/lib/site-context";
import { handleSpotlightMove } from "@/lib/spotlight";
import { Section, SectionHeading } from "./section";
import { Reveal } from "./reveal";

export function WhyRivora() {
  const { locale } = useSite();
  const copy = siteCopy[locale].why;

  return (
    <Section>
      <SectionHeading eyebrow={copy.eyebrow} title={copy.title} description={copy.description} />

      <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {copy.items.map((item, i) => {
          const Icon = advantageIcons[i] ?? advantageIcons[0]!;
          return (
            <Reveal key={item.title} delay={i * 0.06}>
              <div
                onPointerMove={handleSpotlightMove}
                className="glass glass-hover spotlight-card relative h-full rounded-2xl p-6 sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="grid size-10 place-items-center rounded-xl border border-primary/30 bg-primary/10">
                    <Icon className="size-5 text-primary" />
                  </span>
                  <span className="font-mono text-xs text-muted-foreground/45">0{i + 1}</span>
                </div>

                <h3 className="mt-5 text-base font-semibold tracking-tight sm:text-lg">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
