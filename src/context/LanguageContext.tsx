"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { Lang } from "@/data/portfolio";

interface LanguageContextValue {
  lang: Lang;
  toggleLang: () => void;
  t: (es: string, en: string) => string;
}

const STORAGE_KEY = "jj-lang";

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("es");

  // Restore saved preference, or fall back to the browser language on first visit.
  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "es" || saved === "en") {
      setLang(saved);
    } else if (!navigator.language.toLowerCase().startsWith("es")) {
      setLang("en");
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleLang = useCallback(() => {
    setLang((prev) => {
      const next = prev === "es" ? "en" : "es";
      window.localStorage.setItem(STORAGE_KEY, next);
      return next;
    });
  }, []);

  const t = useCallback((es: string, en: string) => (lang === "es" ? es : en), [lang]);

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
