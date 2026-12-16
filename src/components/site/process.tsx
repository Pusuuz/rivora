import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, Terminal } from "lucide-react";
import { siteCopy } from "@/data/site";
import { useSite } from "@/lib/site-context";
import { cn } from "@/lib/utils";
import { Section, SectionHeading } from "./section";
import { Reveal } from "./reveal";

const stageCommands = [
  {
    cmd: "rivora audit --workflow --bottlenecks",
    lines: [
      "[scan] Mapped 14 manual handoffs across reception & CRM",
      "[calc] Est. capacity recovery: +38 hrs/week",
    ],
  },
  {
    cmd: "rivora blueprint --schema --integrations=telegram,payme",
    lines: [
      "[arch] Generated PostgreSQL + webhook architecture",
      "[plan] Locked 30-day sprint milestones",
    ],
  },
  {
    cmd: "rivora build --modules=crm,booking,payments",
    lines: [
      "[ship] Core dashboards + REST webhooks live",
      "[sync] Payme & Click callbacks verified",
    ],
  },
  {
    cmd: "rivora ai:train --lang=uz,ru,en --threshold=0.85",
    lines: [
      "[ai] Indexed price lists & SOP knowledge base",
      "[bot] 24/7 Telegram responder active (0.8s)",
    ],
  },
  {
    cmd: "rivora release --env=production --sla=active",
    lines: [
      "[live] Team onboarded & telemetry streaming",
      "[sla] Zero-downtime monitoring enabled",
    ],
  },
];

export function Process() {
  const { locale } = useSite();
  const copy = siteCopy[locale].process;
  const [active, setActive] = useState(0);

  const currentStep = copy.steps[active] ?? copy.steps[0]!;
  const currentCli = stageCommands[active] ?? stageCommands[0]!;
  const progressPct = ((active + 1) / copy.steps.length) * 100;

  return (
    <Section id="process">
      <SectionHeading eyebrow={copy.eyebrow} title={copy.title} description={copy.description} />

      <Reveal className="mt-14">
        {/* Horizontal 5-node stepper */}
        <div className="relative">
          <div className="mb-4 hidden h-1 w-full overflow-hidden rounded-full bg-secondary md:block">
            <motion.div
              className="h-full rounded-full"
              style={{ backgroundImage: "var(--gradient-brand)" }}
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-5">
            {copy.steps.map((step, i) => {
              const selected = i === active;
              return (
                <button
                  key={step.step}
                  type="button"
                  onClick={() => setActive(i)}
                  className={cn(
                    "relative cursor-pointer rounded-2xl border p-4 text-left transition-all",
                    selected
                      ? "border-primary/50 bg-card/85 shadow-[0_14px_40px_-18px_var(--color-primary)]"
                      : "border-border bg-card/35 hover:border-white/20 hover:bg-card/60",
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={cn(
                        "font-mono text-xs font-bold",
                        selected ? "text-primary" : "text-muted-foreground",
                      )}
                    >
                      {step.step}
                    </span>
                    <span className="font-mono text-[10px] text-accent">{step.timeline}</span>
                  </div>
                  <p className="mt-2 text-sm font-semibold tracking-tight text-foreground">
                    {step.title}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Stage Detail + Mini CLI Window */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${locale}-${currentStep.step}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="glass mt-5 grid grid-cols-1 gap-6 rounded-3xl p-6 sm:p-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center"
          >
            <div>
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl border border-primary/40 bg-primary/15 font-mono text-sm font-bold text-primary">
                  {currentStep.step}
                </span>
                <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-[11px] font-medium text-accent">
                  {currentStep.timeline}
                </span>
              </div>

              <h3 className="mt-5 text-2xl font-bold tracking-tight">{currentStep.title}</h3>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                {currentStep.description}
              </p>
            </div>

            <div
              className="overflow-hidden rounded-2xl border border-border p-4 font-mono text-xs"
              style={{ backgroundColor: "var(--surface-code)" }}
            >
              <div className="flex items-center justify-between border-b border-border/80 pb-2.5 text-[10px] text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <Terminal className="size-3.5 text-primary" />
                  sprint-stage-{currentStep.step}
                </span>
                <span className="text-accent">verified</span>
              </div>

              <p className="mt-3 text-foreground/95">
                <span className="text-primary">$ </span>
                {currentCli.cmd}
              </p>

              <div className="mt-3 space-y-1.5">
                {currentCli.lines.map((line) => (
                  <p
                    key={line}
                    className="flex items-start gap-2 text-[11px] text-muted-foreground"
                  >
                    <CheckCircle2 className="mt-0.5 size-3 shrink-0 text-[var(--syntax-str)]" />
                    <span>{line}</span>
                  </p>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </Reveal>
    </Section>
  );
}
