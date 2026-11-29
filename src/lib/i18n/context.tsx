"use client";

import { createContext, useContext, useSyncExternalStore, useCallback, useEffect, type ReactNode } from "react";

export type Language = "pt" | "en";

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
    const locale = language === "en" ? "en-US" : "pt-BR";
    document.documentElement.lang = locale;
    document.title = language === "en"
      ? "Kadu Ribeiro | AI Engineer & Full Stack Developer"
      : "Kadu Ribeiro | AI Engineer, AI Integration e Full Stack";

    const description = language === "en"
      ? "Portfolio of Kadu Ribeiro, an AI Engineer focused on LLM integration, RAG, Full Stack applications, APIs, automation and intelligent systems."
      : "Portfólio de Kadu Ribeiro, AI Engineer especializado em integração de LLMs, RAG, aplicações Full Stack, APIs, automação e sistemas inteligentes.";
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    document.querySelector('meta[property="og:locale"]')?.setAttribute("content", language === "en" ? "en_US" : "pt_BR");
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

