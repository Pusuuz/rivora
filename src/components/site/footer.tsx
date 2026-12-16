import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Shield } from "lucide-react";
import { siteCopy, type LegalKey } from "@/data/site";
import { useSite } from "@/lib/site-context";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Logo } from "./logo";

export function Footer() {
  const { locale } = useSite();
  const copy = siteCopy[locale].footer;
  const [openLegal, setOpenLegal] = useState<LegalKey | null>(null);

  const activeDoc = openLegal ? copy.legal[openLegal] : null;

  return (
    <footer className="relative overflow-hidden border-t border-border/50 px-5 pb-8 pt-16 sm:px-8">
      <div className="mx-auto w-full max-w-6xl">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <a href="#top" className="inline-block">
              <Logo />
            </a>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {copy.tagline}
            </p>

            <p className="mt-3 font-mono text-xs text-muted-foreground/80">{copy.origin}</p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {copy.columns.map((column) => (
              <div key={column.title}>
                <h3 className="font-mono text-[11px] font-medium tracking-wider text-foreground uppercase">
                  {column.title}
                </h3>

                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      {link.legal ? (
                        <button
                          type="button"
                          onClick={() => setOpenLegal(link.legal ?? null)}
                          className="cursor-pointer text-left text-sm [overflow-wrap:anywhere] text-muted-foreground transition-colors hover:text-foreground"
                        >
                          {link.label}
                        </button>
                      ) : (
                        <a
                          href={link.href ?? "#contact"}
                          className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                        >
                          {link.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="hairline mt-12 h-px w-full" />

        <div className="mt-6 flex flex-col items-center justify-between gap-3 text-xs text-muted-foreground/75 sm:flex-row">
          <p>
            © {new Date().getFullYear()} RIVORA. {copy.rights}
          </p>

          <div className="flex max-w-full flex-wrap items-center justify-center gap-x-4 gap-y-2">
            <button
              type="button"
              onClick={() => setOpenLegal("privacy")}
              className="cursor-pointer transition-colors hover:text-foreground"
            >
              {copy.legal.privacy.title}
            </button>
            <button
              type="button"
              onClick={() => setOpenLegal("terms")}
              className="cursor-pointer transition-colors hover:text-foreground"
            >
              {copy.legal.terms.title}
            </button>
            <button
              type="button"
              onClick={() => setOpenLegal("security")}
              className="cursor-pointer transition-colors hover:text-foreground"
            >
              {copy.legal.security.title}
            </button>
            <Link
              to="/admin"
              className="inline-flex items-center gap-1 rounded-md border border-border/80 bg-card/60 px-2.5 py-1 font-mono text-[11px] text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
            >
              <Shield className="size-3 text-primary" />
              {copy.adminLink}
            </Link>
          </div>
        </div>
      </div>

      <div
        className="pointer-events-none absolute -bottom-40 left-1/2 h-72 w-[80%] -translate-x-1/2 rounded-full blur-3xl"
        style={{
          backgroundImage: "var(--gradient-brand)",
          opacity: 0.14,
        }}
        aria-hidden="true"
      />

      <Dialog open={openLegal !== null} onOpenChange={(next) => !next && setOpenLegal(null)}>
        <DialogContent className="glass rounded-3xl border-border bg-card/95 text-foreground sm:max-w-lg">
          {activeDoc ? (
            <>
              <DialogHeader>
                <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
                  {activeDoc.updated}
                </p>
                <DialogTitle className="mt-1 text-xl">{activeDoc.title}</DialogTitle>
                <DialogDescription className="sr-only">{activeDoc.title}</DialogDescription>
              </DialogHeader>
              <div className="mt-2 space-y-3 text-sm leading-relaxed text-muted-foreground">
                {activeDoc.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </footer>
  );
}
