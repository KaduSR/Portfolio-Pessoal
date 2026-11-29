"use client";

import { createContext, useContext, useSyncExternalStore, useCallback, useEffect, type ReactNode } from "react";
import { ui as ptUi } from "./pt";
import { ui as enUi } from "./en";

export type Language = "pt" | "en";

const metadataByLanguage = {
  pt: ptUi.metadata,
  en: enUi.metadata,
} as const;

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
}

const LanguageContext = createContext<LanguageContextType>({
  language: "pt",
  setLanguage: () => {},
});

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("languagechange-custom", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("languagechange-custom", callback);
  };
}

function getSnapshot(): Language {
  if (typeof window === "undefined") return "pt";
  try {
    const saved = localStorage.getItem("language");
    return saved === "en" ? "en" : "pt";
  } catch {
    return "pt";
  }
}

function getServerSnapshot(): Language {
  return "pt";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const language = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    const meta = metadataByLanguage[language];
    document.documentElement.lang = meta.htmlLang;
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", meta.description);
    document.querySelector('meta[property="og:locale"]')?.setAttribute("content", meta.ogLocale);
  }, [language]);

  const setLanguage = useCallback((lang: Language) => {
    try {
      localStorage.setItem("language", lang);
    } catch {
      // ignore quota / storage errors
    }
    window.dispatchEvent(new Event("languagechange-custom"));
  }, []);

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

