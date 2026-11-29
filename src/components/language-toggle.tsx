"use client";

import { useLanguage } from "@/lib/i18n/context";
import { useContent } from "@/lib/i18n/hooks";
import { useMounted } from "./use-mounted";

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage();
  const mounted = useMounted();
  const { ui } = useContent();

  const currentLang = mounted ? language : "pt";

  return (
    <button
      type="button"
      onClick={() => setLanguage(currentLang === "pt" ? "en" : "pt")}
      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-zinc-300 bg-zinc-100 font-mono text-xs font-bold text-zinc-800 transition hover:border-amber-600/50 hover:text-amber-700 dark:border-white/10 dark:bg-white/5 dark:text-zinc-200 dark:hover:border-amber-400/40 dark:hover:text-amber-300"
      aria-label={currentLang === "pt" ? ui.language.switchToEnglish : ui.language.switchToPortuguese}
    >
      {currentLang.toUpperCase()}
    </button>
  );
}

