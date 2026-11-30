import { advantageIcons, siteCopy } from "@/data/site";
import { useSite } from "@/lib/site-context";
import { Section, SectionHeading } from "./section";
import { Reveal } from "./reveal";

export function WhyRivora() {
  const { locale } = useSite();
  const copy = siteCopy[locale].why;

  return (
    <Section>
      <SectionHeading eyebrow={copy.eyebrow} title={copy.title} description={copy.description} />

      <div className="mt-14 grid gap-4 sm:grid-cols-2">
        {copy.items.map((item, i) => {
          const Icon = advantageIcons[i] ?? advantageIcons[0]!;
          return (
            <Reveal key={item.title} delay={i * 0.06}>
              <div className="glass glass-hover h-full rounded-2xl p-6 sm:p-7">
                <span className="grid size-10 place-items-center rounded-xl border border-accent/25 bg-accent/10">
                  <Icon className="size-5 text-accent" />
                </span>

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
