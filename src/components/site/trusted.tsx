import { siteCopy, trustedByByLocale } from "@/data/site";
import { useSite } from "@/lib/site-context";

export function TrustedBy() {
  const { locale } = useSite();
  const items = trustedByByLocale[locale];
  const row = [...items, ...items];

  return (
    <section className="overflow-hidden border-y border-border/50 bg-card/20 py-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="mb-6 text-center font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground/70">
          {siteCopy[locale].trustedLabel}
        </p>

        <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
          <div className="flex w-max animate-[marquee_30s_linear_infinite] items-center gap-12">
            {row.map((name, i) => (
              <span
                key={`${name}-${i}`}
                className="flex items-center gap-3 whitespace-nowrap text-sm font-medium text-muted-foreground/65 transition-colors hover:text-foreground"
              >
                <span className="size-1.5 rounded-full bg-primary/60" />
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
