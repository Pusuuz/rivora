import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { useRouter } from "@tanstack/react-router";

export type Locale = "en" | "ru" | "uz";
export type Theme = "dark" | "light";

type SiteContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  theme: Theme;
  toggleTheme: () => void;
  selectedOffer: string | null;
  setSelectedOffer: (offer: string | null) => void;
  selectOfferAndScroll: (offer: string) => void;
};

const SiteContext = createContext<SiteContextValue | null>(null);

const LOCALE_KEY = "rivora_locale";
const THEME_KEY = "rivora_theme";

export function SiteProvider({
  children,
  initialLocale,
}: {
  children: ReactNode;
  initialLocale?: Locale | undefined;
}) {
  const router = useRouter();
  const [locale, setLocaleState] = useState<Locale>(initialLocale ?? "en");
  const [theme, setThemeState] = useState<Theme>("dark");
  const [selectedOffer, setSelectedOffer] = useState<string | null>(null);

  useEffect(() => {
    try {
      if (!initialLocale) {
        const savedLocale = window.localStorage.getItem(LOCALE_KEY);
        if (savedLocale === "en" || savedLocale === "ru" || savedLocale === "uz") {
          setLocaleState(savedLocale);
        }
      }

      const savedTheme = window.localStorage.getItem(THEME_KEY);
      if (savedTheme === "light" || savedTheme === "dark") {
        setThemeState(savedTheme);
        document.documentElement.classList.toggle("light", savedTheme === "light");
      }
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [initialLocale]);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback(
    (next: Locale) => {
      setLocaleState(next);
      document.documentElement.lang = next;
      try {
        window.localStorage.setItem(LOCALE_KEY, next);
        const p = window.location.pathname;
        if (p === "/" || p === "/en" || p === "/ru" || p === "/uz") {
          // Update the URL through the router and keep the scroll position,
          // so switching language does not throw the visitor back to the top.
          void router.navigate({ to: `/${next}`, replace: true, resetScroll: false });
        }
      } catch {
        // Ignore storage/history errors
      }
    },
    [router],
  );

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next: Theme = prev === "dark" ? "light" : "dark";
      document.documentElement.classList.toggle("light", next === "light");
      try {
        window.localStorage.setItem(THEME_KEY, next);
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const selectOfferAndScroll = useCallback((offer: string) => {
    setSelectedOffer(offer);
    const target = document.getElementById("contact");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  return (
    <SiteContext.Provider
      value={{
        locale,
        setLocale,
        theme,
        toggleTheme,
        selectedOffer,
        setSelectedOffer,
        selectOfferAndScroll,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) {
    throw new Error("useSite must be used inside SiteProvider");
  }
  return ctx;
}
