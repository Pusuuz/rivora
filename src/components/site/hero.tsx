import { motion } from "motion/react";
import { ArrowRight, PlayCircle, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteCopy } from "@/data/site";
import { useSite } from "@/lib/site-context";
import { DashboardPreview } from "./dashboard-preview";

export function Hero() {
  const { locale } = useSite();
  const copy = siteCopy[locale].hero;

  return (
    <section
      id="top"
      className="relative overflow-hidden px-4 pb-20 pt-28 sm:px-6 sm:pb-28 sm:pt-36"
    >
      {/* Atmospheric mesh & grid backdrop */}
      <div className="mesh-bg pointer-events-none absolute inset-0 opacity-90" aria-hidden="true" />
      <div
        className="grid-lines pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_15%,#000_40%,transparent_100%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-6xl text-center">
        <motion.a
          href="#products"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="glass glass-hover mx-auto inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[11px] tracking-wider text-muted-foreground"
        >
          <Sparkles className="size-3.5 text-accent" />
          <span>{copy.badge}</span>
          <ArrowRight className="size-3.5" />
        </motion.a>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.85,
            delay: 0.08,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="text-gradient mx-auto mt-7 max-w-4xl text-4xl leading-[1.06] font-bold tracking-tight text-balance sm:text-6xl md:text-[4.25rem]"
        >
          {copy.titleLead}
          <span className="text-brand-gradient">{copy.titleAccent}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.18 }}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg"
        >
          {copy.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.28 }}
          className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <Button size="lg" asChild className="group h-12 w-full rounded-xl px-7 sm:w-auto">
            <a href="#contact">
              {copy.primaryCta}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
          </Button>

          <Button
            size="lg"
            variant="outline"
            asChild
            className="h-12 w-full rounded-xl px-7 sm:w-auto"
          >
            <a href="#products">
              <PlayCircle className="size-4 text-primary" />
              {copy.secondaryCta}
            </a>
          </Button>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.75, delay: 0.4 }}
          className="mt-5 font-mono text-xs text-muted-foreground/75"
        >
          {copy.trustLine}
        </motion.p>
      </div>

      <div className="relative mt-14 sm:mt-20">
        <DashboardPreview />
      </div>
    </section>
  );
}
