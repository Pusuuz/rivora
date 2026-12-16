import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";
import { siteCopy } from "@/data/site";
import { useSite } from "@/lib/site-context";
import { Reveal } from "./reveal";

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, {
    once: true,
    margin: "-40px",
  });

  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;

    const duration = 1400;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);

      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value]);

  const formatted = Number.isInteger(value)
    ? Math.round(display).toLocaleString()
    : display.toFixed(2);

  return (
    <span ref={ref} className="text-brand-gradient font-mono">
      {formatted}
      {suffix}
    </span>
  );
}

export function Stats() {
  const { locale } = useSite();
  const items = siteCopy[locale].stats;

  return (
    <section className="relative px-5 py-12 sm:px-8 md:py-16">
      <div className="mx-auto w-full max-w-6xl">
        <div className="glass grid grid-cols-1 gap-8 rounded-3xl p-8 sm:grid-cols-2 sm:p-12 lg:grid-cols-4">
          {items.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.07}>
              <div className="text-center sm:text-left">
                <p className="text-3xl font-bold tracking-tight sm:text-4xl">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </p>

                <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
