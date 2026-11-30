import { siteCopy } from "@/data/site";
import { useSite } from "@/lib/site-context";
import { Section, SectionHeading } from "./section";
import { Reveal } from "./reveal";

export function Process() {
  const { locale } = useSite();
  const copy = siteCopy[locale].process;

  return (
    <Section id="process">
      <SectionHeading eyebrow={copy.eyebrow} title={copy.title} description={copy.description} />

      <div className="relative mt-14">
        <div className="absolute left-[19px] top-2 bottom-2 w-px bg-border md:left-1/2 md:-translate-x-1/2" />

        <div className="space-y-4 md:space-y-0">
          {copy.steps.map((step, i) => (
            <Reveal key={step.step} delay={i * 0.05}>
              <div
                className={`relative flex gap-5 md:w-1/2 md:gap-0 ${
                  i % 2 === 0 ? "md:pr-10 md:text-right" : "md:ml-auto md:pl-10"
                }`}
              >
                <span
                  className={`relative z-10 mt-1 grid size-10 shrink-0 place-items-center rounded-full border border-primary/35 bg-card font-mono text-xs font-semibold text-primary shadow-[0_0_20px_-6px_var(--color-primary)] md:absolute md:top-8 ${
                    i % 2 === 0 ? "md:-right-5" : "md:-left-5"
                  }`}
                >
                  {step.step}
                </span>

                <div className="glass glass-hover w-full rounded-2xl p-6 md:my-3">
                  <div
                    className={`flex flex-wrap items-center gap-2 ${
                      i % 2 === 0 ? "md:justify-end" : "justify-start"
                    }`}
                  >
                    <span className="rounded-full border border-border bg-secondary/60 px-2.5 py-0.5 font-mono text-[10px] font-medium text-accent">
                      {step.timeline}
                    </span>
                  </div>

                  <h3 className="mt-3 text-base font-semibold tracking-tight">{step.title}</h3>

                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
