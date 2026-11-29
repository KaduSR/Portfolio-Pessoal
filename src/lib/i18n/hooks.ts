"use client";

import { useLanguage } from "./context";
import * as pt from "./pt";
import * as en from "./en";
import type { SiteTemplate } from "@/lib/templates";

export function useContent() {
  const { language } = useLanguage();
  return language === "pt" ? pt : en;
}

export function useIsEnglish() {
  const { language } = useLanguage();
  return language === "en";
}

type TemplateTranslation = { category?: string; tagline?: string; description?: string; features?: string[] };

export type LocalizedTemplate = SiteTemplate & {
  displayCategory: string;
};

/**
 * Returns the template list with its translatable fields resolved for the
 * active language, falling back to the original (Portuguese) source values
 * whenever a translation is missing.
 */
export function useTemplates(templates: SiteTemplate[]) {
  const content = useContent();
  const translations = (content.templateTranslations ?? {}) as Record<string, TemplateTranslation>;
  const categoryLabels = content.ui.templates.categories as Record<string, string>;

  return templates.map((template): LocalizedTemplate => {
    const translation = translations[template.slug] ?? {};
    return {
      ...template,
      tagline: translation.tagline ?? template.tagline,
      description: translation.description ?? template.description,
      features: translation.features ?? template.features,
      displayCategory: categoryLabels[template.category] ?? template.category,
    };
  });
}
