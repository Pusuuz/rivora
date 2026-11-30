import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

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

export function SiteProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");
  const [theme, setThemeState] = useState<Theme>("dark");
  const [selectedOffer, setSelectedOffer] = useState<string | null>(null);

  useEffect(() => {
    try {
      const savedLocale = window.localStorage.getItem(LOCALE_KEY);
      if (savedLocale === "en" || savedLocale === "ru" || savedLocale === "uz") {
        setLocaleState(savedLocale);
      }

      const savedTheme = window.localStorage.getItem(THEME_KEY);
      if (savedTheme === "light" || savedTheme === "dark") {
        setThemeState(savedTheme);
        document.documentElement.classList.toggle("light", savedTheme === "light");
      }
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(LOCALE_KEY, next);
    } catch {
      // Ignore storage errors
    }
  }, []);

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
