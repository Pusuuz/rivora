import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ArrowRight, Globe2, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteCopy } from "@/data/site";
import { useSite, type Locale } from "@/lib/site-context";
import { Logo } from "./logo";
import { cn } from "@/lib/utils";

const locales: Array<{ code: Locale; label: string }> = [
  { code: "en", label: "EN" },
  { code: "ru", label: "RU" },
  { code: "uz", label: "UZ" },
];

const themeLabels: Record<Locale, { dark: string; light: string }> = {
  en: { dark: "Obsidian", light: "Daylight" },
  ru: { dark: "Тёмная", light: "Светлая" },
  uz: { dark: "Tungi", light: "Kunduzgi" },
};

export function Navbar() {
  const { locale, setLocale, theme, toggleTheme } = useSite();
  const copy = siteCopy[locale].nav;
  const tLabels = themeLabels[locale];
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-6 sm:pt-4">
      <nav
        aria-label="Primary navigation"
        className={cn(
          "mx-auto flex w-full max-w-6xl items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-500 sm:px-5",
          scrolled
            ? "glass shadow-[0_14px_44px_-16px_rgba(0,0,0,0.35)]"
            : "border border-border bg-background/65 backdrop-blur-xl",
        )}
      >
        <a href="#top" className="shrink-0 focus-visible:outline-none">
          <Logo />
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {copy.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-[var(--surface-hover-tint)] hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          {/* Theme Mode Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="group inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-xl border border-border bg-card/80 px-2.5 font-mono text-[11px] font-medium text-foreground transition-all hover:border-primary/45"
          >
            <AnimatePresence mode="wait" initial={false}>
              {theme === "dark" ? (
                <motion.span
                  key="moon"
                  initial={{ rotate: -60, opacity: 0, scale: 0.7 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 60, opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.22 }}
                  className="inline-flex items-center gap-1.5"
                >
                  <Moon className="size-3.5 text-primary" />
                  <span className="hidden lg:inline">{tLabels.dark}</span>
                </motion.span>
              ) : (
                <motion.span
                  key="sun"
                  initial={{ rotate: 60, opacity: 0, scale: 0.7 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: -60, opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.22 }}
                  className="inline-flex items-center gap-1.5"
                >
                  <Sun className="size-3.5 text-primary" />
                  <span className="hidden lg:inline">{tLabels.light}</span>
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          {/* Language Switcher */}
          <div
            className="flex items-center rounded-xl border border-border bg-card/80 p-0.5"
            role="group"
            aria-label="Language switcher"
          >
            {locales.map((item) => {
              const active = locale === item.code;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => setLocale(item.code)}
                  className={cn(
                    "relative cursor-pointer rounded-lg px-2.5 py-1 font-mono text-[11px] font-medium transition-colors",
                    active
                      ? "text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId="nav-locale-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-primary shadow-sm"
                    />
                  ) : null}
                  <span className="relative">{item.label}</span>
                </button>
              );
            })}
          </div>

          <Button size="sm" asChild className="group rounded-xl">
            <a href="#contact">
              {copy.cta}
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
            </a>
          </Button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="grid size-9 cursor-pointer place-items-center rounded-xl border border-border bg-card/70 text-foreground"
          >
            {theme === "dark" ? (
              <Moon className="size-4 text-primary" />
            ) : (
              <Sun className="size-4 text-primary" />
            )}
          </button>

          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid size-9 cursor-pointer place-items-center rounded-xl border border-border bg-card/70 text-foreground"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="glass mx-auto mt-2 w-full max-w-6xl rounded-2xl p-3 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {copy.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-[var(--surface-hover-tint)] hover:text-foreground"
                >
                  {link.label}
                </a>
              ))}

              <div className="my-2 flex items-center justify-between rounded-xl border border-border bg-card/70 px-3 py-2">
                <span className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Globe2 className="size-3.5 text-primary" />
                  Language
                </span>
                <div className="flex items-center gap-1">
                  {locales.map((item) => (
                    <button
                      key={item.code}
                      type="button"
                      onClick={() => setLocale(item.code)}
                      className={cn(
                        "cursor-pointer rounded-lg px-2.5 py-1 font-mono text-xs font-medium transition-colors",
                        locale === item.code
                          ? "bg-primary text-primary-foreground"
                          : "text-muted-foreground hover:text-foreground",
                      )}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <Button className="mt-1 rounded-xl" asChild onClick={() => setOpen(false)}>
                <a href="#contact">
                  {copy.cta}
                  <ArrowRight className="size-4" />
                </a>
              </Button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
