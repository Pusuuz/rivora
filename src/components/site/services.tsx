import { serviceIcons, siteCopy } from "@/data/site";
import { useSite } from "@/lib/site-context";
import { handleSpotlightMove } from "@/lib/spotlight";
import { cn } from "@/lib/utils";
import { Section, SectionHeading } from "./section";
import { Reveal } from "./reveal";

export function Services() {
  const { locale } = useSite();
  const copy = siteCopy[locale].services;

  return (
    <Section id="services">
      <SectionHeading eyebrow={copy.eyebrow} title={copy.title} description={copy.description} />

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
        {copy.items.map((service, i) => {
          const Icon = serviceIcons[i] ?? serviceIcons[0]!;
          const isFeatured = Boolean(service.featured);

          return (
            <Reveal
              key={service.title}
              delay={i * 0.04}
              className={cn(isFeatured ? "lg:col-span-6" : "lg:col-span-3")}
            >
              <article
                onPointerMove={handleSpotlightMove}
                className={cn(
                  "glass glass-hover spotlight-card group relative flex h-full flex-col overflow-hidden rounded-2xl p-6",
                  isFeatured && "border-primary/25 bg-card/45 p-7",
                )}
              >
                {isFeatured ? (
                  <div
                    className="pointer-events-none absolute inset-x-0 top-0 h-px opacity-70"
                    style={{ backgroundImage: "var(--gradient-brand)" }}
                    aria-hidden="true"
                  />
                ) : null}

                <div className="flex items-center justify-between gap-3">
                  <span
                    className={cn(
                      "grid size-10 place-items-center rounded-xl border border-border bg-secondary/55 transition-colors group-hover:border-primary/45",
                      isFeatured && "size-11 bg-primary/12",
                    )}
                  >
                    <Icon className="size-4.5 text-primary" />
                  </span>

                  <span
                    className={cn(
                      "rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider",
                      isFeatured
                        ? "border-accent/35 bg-accent/10 text-accent"
                        : "border-border bg-secondary/40 text-muted-foreground",
                    )}
                  >
                    {service.tag}
                  </span>
                </div>

                <h3
                  className={cn(
                    "mt-5 font-semibold tracking-tight",
                    isFeatured ? "text-lg" : "text-base",
                  )}
                >
                  {service.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
