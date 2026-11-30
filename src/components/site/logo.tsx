export function Logo({ className }: { className?: string }) {
  return (
    <span className={className}>
      <span className="flex items-center gap-2.5">
        <span className="relative grid size-8 place-items-center overflow-hidden rounded-[10px] border border-primary/40 bg-card shadow-[0_0_24px_-8px_var(--color-primary)]">
          <span
            className="absolute inset-0 opacity-20"
            style={{ backgroundImage: "var(--gradient-brand)" }}
          />
          <svg
            viewBox="0 0 24 24"
            className="relative size-4 text-primary"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5 19V6a1 1 0 0 1 1-1h6a4 4 0 0 1 1.6 7.7L19 19" />
          </svg>
        </span>
        <span className="flex items-baseline gap-1.5">
          <span className="font-display text-[17px] font-bold tracking-tight text-foreground">
            RIVORA
          </span>
          <span className="hidden font-mono text-[10px] font-medium text-primary/90 sm:inline">
            .AI
          </span>
        </span>
      </span>
    </span>
  );
}
