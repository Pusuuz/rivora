import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { productIcons, siteCopy } from "@/data/site";
import { useSite } from "@/lib/site-context";
import { cn } from "@/lib/utils";
import { Section, SectionHeading } from "./section";
import { Reveal } from "./reveal";

export function Products() {
  const { locale, selectOfferAndScroll } = useSite();
  const copy = siteCopy[locale].products;
  const [active, setActive] = useState(0);

  const product = copy.items[active] ?? copy.items[0]!;
  const Icon = productIcons[active] ?? productIcons[0]!;

  return (
    <Section id="products">
      <SectionHeading eyebrow={copy.eyebrow} title={copy.title} description={copy.description} />

      <Reveal className="mt-12">
        <div className="flex flex-wrap justify-center gap-2">
          {copy.items.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setActive(i)}
              className={cn(
                "relative cursor-pointer rounded-full px-4 py-2 text-sm font-medium transition-colors",
                active === i ? "text-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {active === i ? (
                <motion.span
                  layoutId="product-pill"
                  className="absolute inset-0 rounded-full border border-primary/45 bg-primary/15"
                  transition={{
                    type: "spring",
                    stiffness: 380,
                    damping: 32,
                  }}
                />
              ) : null}

              <span className="relative">{p.name}</span>
            </button>
          ))}
        </div>
      </Reveal>

      <Reveal delay={0.08} className="mt-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${locale}-${product.id}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{
              duration: 0.3,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="glass grid gap-8 rounded-3xl p-6 sm:p-10 lg:grid-cols-2 lg:items-center"
          >
            <div>
              <div className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-2xl border border-primary/30 bg-primary/10">
                  <Icon className="size-5 text-primary" />
                </span>
                <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-[11px] font-medium text-accent">
                  {product.status}
                </span>
              </div>

              <p className="mt-5 font-mono text-xs tracking-[0.16em] text-muted-foreground uppercase">
                {product.tagline}
              </p>

              <h3 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                {product.name}
              </h3>

              <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
                {product.description}
              </p>

              <button
                type="button"
                onClick={() => selectOfferAndScroll(product.name)}
                className="group mt-6 inline-flex cursor-pointer items-center gap-2 rounded-xl border border-primary/35 bg-primary/12 px-4 py-2.5 text-sm font-medium text-primary transition-colors hover:bg-primary/20"
              >
                {copy.cta}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {product.metrics.map((metric) => (
                <div key={metric.label} className="rounded-2xl border border-border bg-card/65 p-5">
                  <p className="text-brand-gradient font-mono text-2xl font-semibold tracking-tight">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">{metric.label}</p>
                </div>
              ))}

              <div className="rounded-2xl border border-border bg-card/65 p-5 sm:col-span-2">
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span className="font-medium text-foreground/90">{product.previewTitle}</span>
                  <span className="font-mono text-[11px] text-accent">{copy.statusLabel}</span>
                </div>

                <div className="mt-4 space-y-2.5">
                  {product.previewRows.map((row, idx) => (
                    <motion.div
                      key={row.label}
                      initial={{ opacity: 0, x: 8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05, duration: 0.3 }}
                      className="flex items-center justify-between gap-3 rounded-xl border border-border/80 bg-background/55 px-3.5 py-2.5"
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <CheckCircle2 className="size-4 shrink-0 text-accent" />
                        <div className="min-w-0">
                          <p className="truncate text-xs font-medium text-foreground">
                            {row.label}
                          </p>
                          <p className="truncate text-[11px] text-muted-foreground">{row.detail}</p>
                        </div>
                      </div>
                      <span className="shrink-0 rounded-md border border-border bg-secondary/70 px-2 py-0.5 font-mono text-[11px] text-foreground/90">
                        {row.badge}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </Reveal>
    </Section>
  );
}
