"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, Search, Sparkles } from "lucide-react";
import { siteTemplates, templateCategories } from "@/lib/templates";
import { useContent, useTemplates } from "@/lib/i18n/hooks";

export function TemplateCatalog() {
  const { ui, templateTranslations } = useContent();
  const labels = ui.templates;
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<(typeof templateCategories)[number]>("Todos");

  const templates = useTemplates(siteTemplates);

  const filteredTemplates = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    return templates.filter((template) => {
      const matchesCategory = category === "Todos" || template.category === category;
      const raw = siteTemplates.find((item) => item.slug === template.slug);
      const translation = templateTranslations?.[template.slug];
      const searchable = [
        template.name,
        template.brand,
        template.category,
        template.displayCategory,
        template.tagline,
        raw?.tagline,
        raw?.description,
        translation?.tagline,
        translation?.description,
        ...template.stack,
      ]
        .filter(Boolean)
        .join(" ")
        .toLocaleLowerCase();
      return matchesCategory && (!normalizedQuery || searchable.includes(normalizedQuery));
    });
  }, [query, category, templates, templateTranslations]);

  return (
    <>
      <section className="relative overflow-hidden border-b border-zinc-200 bg-zinc-50 dark:border-white/10 dark:bg-zinc-950">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(251,191,36,0.13),transparent_55%)]" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.25em] text-amber-700 dark:text-amber-300">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            {labels.labLabel}
          </div>
          <h1 className="mt-5 max-w-4xl text-4xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-5xl lg:text-6xl">
            {labels.title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-zinc-700 dark:text-zinc-300 sm:text-lg">
            {labels.description}
          </p>
          <div className="mt-8 flex flex-wrap gap-3 text-sm">
            <span className="rounded-full border border-amber-500/30 bg-amber-400/10 px-4 py-2 font-medium text-amber-800 dark:text-amber-200">
              {siteTemplates.length} {labels.concepts}
            </span>
            <span className="rounded-full border border-zinc-300 bg-white/70 px-4 py-2 text-zinc-700 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300">
              {labels.demoData}
            </span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-amber-700 dark:text-amber-300">{labels.library}</p>
            <h2 className="mt-2 text-2xl font-bold text-zinc-950 dark:text-white sm:text-3xl">{labels.explore}</h2>
            <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
              {labels.exploreDescription}
            </p>
          </div>
          <label className="relative block w-full lg:max-w-sm">
            <span className="sr-only">{labels.searchTemplates}</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" aria-hidden="true" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={labels.searchPlaceholder}
              className="w-full rounded-2xl border border-zinc-300 bg-white py-3 pl-11 pr-4 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-500 focus:border-amber-500 dark:border-white/10 dark:bg-white/5 dark:text-white"
            />
          </label>
        </div>

        <div className="mt-6 flex gap-2 overflow-x-auto pb-2" aria-label={labels.filterByCategory}>
          {templateCategories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              aria-pressed={category === item}
              className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-500 ${
                category === item
                  ? "border-amber-400 bg-amber-400 text-zinc-950"
                  : "border-zinc-300 bg-white text-zinc-700 hover:border-amber-500/50 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300"
              }`}
            >
              {labels.categories[item] ?? item}
            </button>
          ))}
        </div>

        <p className="mt-5 text-xs text-zinc-500 dark:text-zinc-400" aria-live="polite">
          {filteredTemplates.length} {filteredTemplates.length === 1 ? labels.foundOne : labels.foundMany}
        </p>

        {filteredTemplates.length ? (
          <div className="mt-4 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {filteredTemplates.map((template) => (
              <article
                key={template.slug}
                className="group flex min-w-0 flex-col overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-xl hover:shadow-zinc-300/30 dark:border-white/10 dark:bg-zinc-900 dark:hover:shadow-black/20"
              >
                <div className={`relative overflow-hidden bg-gradient-to-br p-4 sm:p-5 ${template.accent}`}>
                  <div className="overflow-hidden rounded-2xl border border-white/40 bg-white/95 p-4 shadow-lg dark:border-white/10 dark:bg-zinc-950/95">
                    <div className="flex items-center justify-between gap-3 border-b border-zinc-200 pb-3 dark:border-white/10">
                      <div className="flex items-center gap-2">
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-300 text-xs font-bold text-zinc-950">{template.mark}</span>
                        <span className="truncate text-[10px] font-bold tracking-[0.14em] text-zinc-800 dark:text-zinc-100">{template.brand}</span>
                      </div>
                      <span className="rounded-full border border-zinc-200 px-2 py-1 text-[9px] font-medium uppercase tracking-wider text-zinc-500 dark:border-white/10 dark:text-zinc-400">{labels.preview}</span>
                    </div>

                    <div className="mt-4 grid min-h-[120px] grid-cols-[1.1fr_0.9fr] gap-3">
                      <div className="flex min-w-0 flex-col justify-center">
                        <span className="w-fit rounded-full bg-amber-400/15 px-2 py-1 text-[8px] font-semibold uppercase tracking-wide text-amber-800 dark:text-amber-200">{template.displayCategory}</span>
                        <p className="mt-3 line-clamp-2 text-sm font-bold leading-tight text-zinc-900 dark:text-white">{template.tagline}</p>
                        <div className="mt-3 flex gap-1.5">
                          <span className="h-2 w-12 rounded-full bg-amber-400" />
                          <span className="h-2 w-8 rounded-full bg-zinc-200 dark:bg-white/15" />
                        </div>
                      </div>

                      <div className="flex min-w-0 flex-col gap-2">
                        {template.kind === "shop" ? (
                          <div className="grid grid-cols-2 gap-2">
                            <span className="aspect-square rounded-lg bg-amber-100 dark:bg-amber-400/15" />
                            <span className="aspect-square rounded-lg bg-rose-100 dark:bg-rose-400/15" />
                            <span className="h-2 rounded-full bg-zinc-200 dark:bg-white/15" />
                            <span className="h-2 rounded-full bg-zinc-200 dark:bg-white/15" />
                          </div>
                        ) : ["clinic", "psychology", "fitness", "course", "learning", "language"].includes(template.kind) ? (
                          <>
                            <span className="h-12 rounded-xl bg-emerald-100 dark:bg-emerald-400/10" />
                            <span className="h-3 w-4/5 rounded-full bg-zinc-200 dark:bg-white/15" />
                            <span className="h-3 w-3/5 rounded-full bg-zinc-200 dark:bg-white/15" />
                          </>
                        ) : ["fintech", "crypto", "currency", "industrial", "weather"].includes(template.kind) ? (
                          <>
                            <div className="grid grid-cols-2 gap-2">
                              <span className="h-9 rounded-lg bg-sky-100 dark:bg-sky-400/10" />
                              <span className="h-9 rounded-lg bg-violet-100 dark:bg-violet-400/10" />
                            </div>
                            <span className="h-8 rounded-lg bg-zinc-100 dark:bg-white/5" />
                            <div className="flex h-5 items-end gap-1">
                              <span className="h-2/3 flex-1 rounded-t bg-amber-300" />
                              <span className="h-full flex-1 rounded-t bg-amber-400" />
                              <span className="h-1/2 flex-1 rounded-t bg-amber-200" />
                              <span className="h-4/5 flex-1 rounded-t bg-amber-300" />
                            </div>
                          </>
                        ) : (
                          <>
                            <span className="h-12 rounded-xl bg-zinc-100 dark:bg-white/5" />
                            <span className="h-3 rounded-full bg-zinc-200 dark:bg-white/15" />
                            <span className="h-3 w-4/5 rounded-full bg-zinc-200 dark:bg-white/15" />
                          </>
                        )}
                      </div>
                    </div>
                    <p className="mt-3 text-[9px] text-zinc-400 dark:text-zinc-500">{labels.demoData}</p>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full bg-amber-400/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-amber-800 dark:text-amber-200">
                      {template.displayCategory}
                    </span>
                    <span className="text-[11px] text-zinc-500">{labels.concept}</span>
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-zinc-950 dark:text-white">{template.name}</h3>
                  <p className="mt-2 line-clamp-3 flex-1 text-sm leading-6 text-zinc-600 dark:text-zinc-300">{template.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {template.stack.slice(0, 3).map((tech) => (
                      <span key={tech} className="rounded-lg border border-zinc-200 px-2.5 py-1 text-[11px] text-zinc-600 dark:border-white/10 dark:text-zinc-400">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/templates/${template.slug}`}
                    className="mt-5 inline-flex items-center justify-between rounded-xl bg-zinc-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-amber-400 hover:text-zinc-950 dark:bg-white dark:text-zinc-950 dark:hover:bg-amber-300"
                  >
                    {labels.viewDemo}
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-3xl border border-dashed border-zinc-300 px-6 py-16 text-center dark:border-white/15">
            <p className="font-semibold text-zinc-900 dark:text-white">{labels.emptyTitle}</p>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{labels.emptyDescription}</p>
            <button
              type="button"
              onClick={() => { setQuery(""); setCategory("Todos"); }}
              className="mt-5 rounded-full bg-amber-400 px-4 py-2 text-sm font-semibold text-zinc-950 hover:bg-amber-300"
            >
              {labels.clearFilters}
            </button>
          </div>
        )}
      </section>
    </>
  );
}
