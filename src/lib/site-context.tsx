import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

export type Locale = "en" | "ru" | "uz";

type SiteContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  selectedOffer: string | null;
  setSelectedOffer: (offer: string | null) => void;
  selectOfferAndScroll: (offer: string) => void;
};

const SiteContext = createContext<SiteContextValue | null>(null);

const STORAGE_KEY = "rivora_locale";

export function SiteProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");
  const [selectedOffer, setSelectedOffer] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "en" || saved === "ru" || saved === "uz") {
        setLocaleState(saved);
      }
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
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
