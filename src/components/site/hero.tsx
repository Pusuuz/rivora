import { motion } from "motion/react";
import { ArrowRight, Moon, PlayCircle, Sparkles, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteCopy } from "@/data/site";
import { useSite } from "@/lib/site-context";
import { LiveCodeWindow } from "./live-code-window";
import { DashboardPreview } from "./dashboard-preview";

export function Hero() {
  const { locale, theme } = useSite();
  const copy = siteCopy[locale].hero;

  return (
    <section
      id="top"
      className="relative overflow-hidden px-4 pb-20 pt-28 sm:px-6 sm:pb-28 sm:pt-36"
    >
      {/* Dark mode: dot-matrix starfield; Light mode: architectural blueprint grid */}
      <div className="mesh-bg pointer-events-none absolute inset-0 opacity-95" aria-hidden="true" />
      <div
        className="hero-pattern pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_78%_68%_at_50%_18%,#000_35%,transparent_100%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-6xl">
        {/* Asymmetric split hero */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.06fr_0.94fr] lg:items-center lg:gap-10">
          <div className="text-center lg:text-left">
            <motion.a
              href="#products"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="glass glass-hover inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[11px] tracking-wider text-muted-foreground"
            >
              <span className="size-1.5 animate-pulse rounded-full bg-primary shadow-[0_0_8px_var(--color-primary)]" />
              <Sparkles className="size-3.5 text-primary" />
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
              className="text-gradient mt-6 text-4xl leading-[1.04] font-bold tracking-tight text-balance sm:text-5xl xl:text-[3.75rem]"
            >
              {copy.titleLead}
              <span className="text-brand-gradient">{copy.titleAccent}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.18 }}
              className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg lg:mx-0"
            >
              {copy.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.28 }}
              className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start"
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
                  <PlayCircle className="size-4 text-accent" />
                  {copy.secondaryCta}
                </a>
              </Button>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.75, delay: 0.38 }}
              className="mt-5 font-mono text-xs text-muted-foreground/75"
            >
              {copy.trustLine}
            </motion.p>

            {/* Micro-telemetry strip */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.45 }}
              className="mx-auto mt-8 grid max-w-md grid-cols-3 divide-x divide-border rounded-2xl border border-border bg-card/55 py-3 backdrop-blur-md lg:mx-0"
            >
              <div className="px-3 text-center lg:text-left">
                <p className="font-mono text-sm font-bold text-primary">{copy.floatingLeftValue}</p>
                <p className="mt-0.5 text-[10px] leading-tight text-muted-foreground">
                  {copy.floatingLeftLabel}
                </p>
              </div>
              <div className="px-3 text-center lg:text-left">
                <p className="font-mono text-sm font-bold text-accent">{copy.floatingRightValue}</p>
                <p className="mt-0.5 text-[10px] leading-tight text-muted-foreground">
                  {copy.floatingRightLabel}
                </p>
              </div>
              <div className="px-3 text-center lg:text-left">
                <p className="inline-flex items-center gap-1.5 font-mono text-sm font-bold text-foreground">
                  {theme === "dark" ? (
                    <Moon className="size-3.5 text-primary" />
                  ) : (
                    <Sun className="size-3.5 text-primary" />
                  )}
                  <span>UZ · RU · EN</span>
                </p>
                <p className="mt-0.5 text-[10px] leading-tight text-muted-foreground">
                  {theme === "dark" ? "Night Ops Ready" : "Daylight Studio"}
                </p>
              </div>
            </motion.div>
          </div>

          <LiveCodeWindow />
        </div>

        {/* Full-width Command Center Preview below */}
        <div className="relative mt-16 sm:mt-24">
          <DashboardPreview />
        </div>
      </div>
    </section>
  );
}
