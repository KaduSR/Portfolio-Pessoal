"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Check, CircleHelp, Code2, ExternalLink, Search, ShoppingBag, Sparkles } from "lucide-react";
import type { SiteTemplate } from "@/lib/templates";
import { useContent, useTemplates, useIsEnglish } from "@/lib/i18n/hooks";

type Props = { template: SiteTemplate };

const shopItems = [
  { id: 1, name: "Luminária Arco", nameEn: "Arc Lamp", category: "Casa", categoryEn: "Home", price: 189.9, label: "Design", labelEn: "Design" },
  { id: 2, name: "Mochila Urbana", nameEn: "Urban Backpack", category: "Acessórios", categoryEn: "Accessories", price: 249.9, label: "Mais vendido", labelEn: "Best seller" },
  { id: 3, name: "Garrafa Térmica", nameEn: "Thermal Bottle", category: "Acessórios", categoryEn: "Accessories", price: 89.9, label: "Novo", labelEn: "New" },
  { id: 4, name: "Caderno Essencial", nameEn: "Essential Notebook", category: "Papelaria", categoryEn: "Stationery", price: 39.9, label: "Minimalista", labelEn: "Minimal" },
];

const ALL_FILTER = "__all__";

// `categoryKey` / `groupKey` são chaves estáveis: o rótulo exibido e o filtro
// vêm do dicionário do idioma ativo, nunca da string literal em português.
const articles = [
  { categoryKey: "strategy", title: "Como planejar um projeto digital com clareza", titleEn: "How to plan a digital project with clarity", read: "6 min" },
  { categoryKey: "design", title: "Experiência do usuário começa antes da interface", titleEn: "User experience starts before the interface", read: "4 min" },
  { categoryKey: "content", title: "Organizando conteúdo para crescer com consistência", titleEn: "Organizing content to grow with consistency", read: "8 min" },
  { categoryKey: "technology", title: "O que avaliar antes de integrar uma nova API", titleEn: "What to evaluate before integrating a new API", read: "5 min" },
] as const;

const catalogItems = [
  { name: "Lumina", groupKey: "forest" },
  { name: "Aquarel", groupKey: "ocean" },
  { name: "Brasaul", groupKey: "mountain" },
  { name: "Nébora", groupKey: "forest" },
  { name: "Ventor", groupKey: "mountain" },
  { name: "Maris", groupKey: "ocean" },
] as const;

const rates: Record<string, number> = { BRL: 1, USD: 5.2, EUR: 5.65, GBP: 6.6 };

export function TemplateDemo({ template: sourceTemplate }: Props) {
  const { ui } = useContent();
  const labels = ui.templates;
  const isEn = useIsEnglish();
  const template = useTemplates([sourceTemplate])[0];
  const [notice, setNotice] = useState("");
  const [cart, setCart] = useState<number[]>([]);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<string>(ALL_FILTER);
  const [amount, setAmount] = useState("100");
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("BRL");
  const [city, setCity] = useState("Valença, RJ");

  const currency = (value: number, code = "BRL") =>
    new Intl.NumberFormat(isEn ? "en-US" : "pt-BR", { style: "currency", currency: code }).format(value);

  const darkDesign = ["fintech", "ai-saas", "tech", "collectibles", "crypto", "industrial", "directory"].includes(template.kind);
  const catalogDetails = labels.catalogDetails as Record<string, string>;
  const metrics = labels.demoMetrics;
  const articleFilters = [
    { value: ALL_FILTER, label: labels.all },
    { value: "strategy", label: labels.strategy },
    { value: "design", label: labels.design },
    { value: "content", label: labels.content },
    { value: "technology", label: labels.technology },
  ];
  const habitatFilters = [
    { value: ALL_FILTER, label: labels.all },
    { value: "forest", label: labels.forest },
    { value: "ocean", label: labels.ocean },
    { value: "mountain", label: labels.mountain },
  ];
  const categoryLabel = (key: string) => articleFilters.find((item) => item.value === key)?.label ?? key;
  const habitatLabel = (key: string) => habitatFilters.find((item) => item.value === key)?.label ?? key;

  const filteredArticles = useMemo(() => articles.filter((article) =>
    (filter === ALL_FILTER || article.categoryKey === filter) &&
    (isEn ? article.titleEn : article.title).toLocaleLowerCase().includes(query.toLocaleLowerCase())
  ), [filter, query, isEn]);

  const filteredCatalog = useMemo(() => catalogItems.filter((item) =>
    (filter === ALL_FILTER || item.groupKey === filter) &&
    item.name.toLocaleLowerCase().includes(query.toLocaleLowerCase())
  ), [filter, query]);

  const cartTotal = cart.reduce((sum, id) => sum + (shopItems.find((item) => item.id === id)?.price ?? 0), 0);
  const convertedValue = (Number(amount) || 0) * rates[from] / rates[to];

  return (
    <main className={darkDesign ? "min-h-screen bg-zinc-950 text-white" : "min-h-screen bg-stone-50 text-zinc-900"}>
      <div className={darkDesign ? "border-b border-white/10 bg-zinc-950/90" : "border-b border-zinc-200 bg-white/90"}>
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/templates" className="inline-flex items-center gap-2 text-sm text-zinc-500 transition hover:text-amber-500">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {labels.allTemplates}
          </Link>
          <span className="hidden rounded-full border border-amber-500/30 bg-amber-400/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-200 sm:inline-flex">
            {labels.conceptDemo}
          </span>
          <Link href="/#contato" className="rounded-full bg-amber-400 px-4 py-2 text-sm font-semibold text-zinc-950 transition hover:bg-amber-300">
            {labels.requestProject}
          </Link>
        </div>
      </div>

      <section className={`relative overflow-hidden border-b ${darkDesign ? "border-white/10" : "border-zinc-200"}`}>
        <div className={`absolute inset-0 bg-gradient-to-br ${template.accent}`} />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:px-8 lg:py-24">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-400/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-amber-700 dark:text-amber-200">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {template.displayCategory}
            </div>
            <p className={`mt-6 text-sm font-bold tracking-[0.25em] ${darkDesign ? "text-zinc-300" : "text-zinc-600"}`}>{template.brand}</p>
            <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">{template.tagline}</h1>
            <p className={`mt-5 max-w-2xl text-base leading-8 sm:text-lg ${darkDesign ? "text-zinc-300" : "text-zinc-600"}`}>{template.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#experiencia" className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-5 py-3 text-sm font-bold text-zinc-950 transition hover:bg-amber-300">
                {labels.exploreDemo} <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <button type="button" onClick={() => setNotice(labels.conceptualNotice)} className={`rounded-full border px-5 py-3 text-sm font-semibold transition ${darkDesign ? "border-white/15 text-white hover:border-amber-300" : "border-zinc-300 text-zinc-800 hover:border-amber-500"}`}>
                {labels.howItWorks}
              </button>
            </div>
          </div>

          <div className={`rounded-3xl border p-4 shadow-2xl ${darkDesign ? "border-white/10 bg-zinc-900/80 shadow-black/30" : "border-white/80 bg-white/80 shadow-zinc-300/30"}`}>
            <div className={`rounded-2xl p-5 sm:p-7 ${darkDesign ? "bg-zinc-950" : "bg-white"}`}>
              <div className="flex items-center justify-between gap-3 border-b border-current/10 pb-4">
                <div className="flex items-center gap-2">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-300 font-bold text-zinc-950">{template.mark}</span>
                  <span className="text-sm font-bold tracking-wide">{template.brand}</span>
                </div>
                <span className="text-[10px] uppercase tracking-[0.18em] text-zinc-500">{labels.previewUi}</span>
              </div>
              <div className="mt-6 space-y-3">
                <div className="h-3 w-1/3 rounded-full bg-current/15" />
                <div className="h-5 w-5/6 rounded-full bg-current/80" />
                <div className="h-5 w-2/3 rounded-full bg-current/60" />
                <div className="h-2 w-4/5 rounded-full bg-current/15" />
                <div className="mt-6 grid grid-cols-3 gap-3">
                  <div className="h-20 rounded-xl border border-current/10 bg-current/[0.03] p-2"><div className="h-2 w-8 rounded-full bg-amber-300" /></div>
                  <div className="h-20 rounded-xl border border-current/10 bg-current/[0.03] p-2"><div className="h-2 w-10 rounded-full bg-current/20" /></div>
                  <div className="h-20 rounded-xl border border-current/10 bg-current/[0.03] p-2"><div className="h-2 w-6 rounded-full bg-current/20" /></div>
                </div>
              </div>
              <p className="mt-5 text-xs leading-5 text-zinc-500">{labels.fictionalNotice}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="experiencia" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-700 dark:text-amber-300">{labels.insideTemplate}</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{labels.readyStructure}</h2>
            <p className={`mt-4 text-sm leading-7 ${darkDesign ? "text-zinc-400" : "text-zinc-600"}`}>
              {labels.structureDescription}
            </p>
            <div className={`mt-6 rounded-2xl border p-4 ${darkDesign ? "border-white/10 bg-white/[0.03]" : "border-zinc-200 bg-white"}`}>
              <div className="flex items-center gap-2 text-sm font-semibold"><Code2 className="h-4 w-4 text-amber-500" aria-hidden="true" /> {labels.indicativeTech}</div>
              <div className="mt-3 flex flex-wrap gap-2">
                {template.stack.map((tech) => <span key={tech} className="rounded-full border border-current/10 px-3 py-1.5 text-xs opacity-80">{tech}</span>)}
              </div>
            </div>
          </div>

          <div>
            {template.kind === "shop" ? (
              <div className={`rounded-3xl border p-5 sm:p-7 ${darkDesign ? "border-white/10 bg-zinc-900" : "border-zinc-200 bg-white"}`}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div><p className="text-xs font-semibold uppercase tracking-wider text-amber-600">{labels.shopShowcase}</p><h3 className="mt-1 text-xl font-bold">{labels.selectedProducts}</h3></div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-current/10 px-3 py-2 text-sm"><ShoppingBag className="h-4 w-4" aria-hidden="true" /> {cart.length} {labels.items}</div>
                </div>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {shopItems.map((item) => (
                    <div key={item.id} className="rounded-2xl border border-current/10 p-4">
                      <div className="flex h-24 items-center justify-center rounded-xl bg-gradient-to-br from-amber-300/30 to-orange-500/10"><ShoppingBag className="h-8 w-8 opacity-70" aria-hidden="true" /></div>
                      <p className="mt-3 text-[10px] font-semibold uppercase tracking-wider text-amber-600">{(isEn ? item.labelEn : item.label)} · {(isEn ? item.categoryEn : item.category)}</p>
                      <h4 className="mt-1 font-semibold">{isEn ? item.nameEn : item.name}</h4>
                      <div className="mt-3 flex items-center justify-between gap-2"><span className="text-sm font-bold">{currency(item.price)}</span><button type="button" onClick={() => { setCart((items) => [...items, item.id]); setNotice(labels.add); }} className="rounded-full bg-amber-400 px-3 py-2 text-xs font-bold text-zinc-950 hover:bg-amber-300">{labels.add}</button></div>
                    </div>
                  ))}
                </div>
                <div className="mt-5 rounded-2xl bg-current/[0.04] p-4 text-sm"><div className="flex items-center justify-between"><span>{labels.demoTotal}</span><strong>{currency(cartTotal)}</strong></div><p className="mt-2 text-xs opacity-60">{labels.noRealOrder}</p><button type="button" onClick={() => { setCart([]); setNotice(labels.cartCleared); }} className="mt-3 text-xs font-semibold text-amber-600 hover:underline">{labels.clearCart}</button></div>
              </div>
            ) : template.kind === "currency" ? (
              <div className={`rounded-3xl border p-5 sm:p-7 ${darkDesign ? "border-white/10 bg-zinc-900" : "border-zinc-200 bg-white"}`}>
                <p className="text-xs font-semibold uppercase tracking-wider text-amber-600">{labels.currencyConverter}</p><h3 className="mt-1 text-xl font-bold">{labels.simulateConversion}</h3>
                <label className="mt-5 block text-sm font-medium">{labels.value}<input inputMode="decimal" value={amount} onChange={(event) => setAmount(event.target.value)} className="mt-2 w-full rounded-xl border border-current/15 bg-transparent px-4 py-3" /></label>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <label className="text-sm font-medium">{labels.from}<select value={from} onChange={(event) => setFrom(event.target.value)} className="mt-2 w-full rounded-xl border border-current/15 bg-transparent px-4 py-3">{Object.keys(rates).map((code) => <option key={code} value={code} className="text-zinc-900">{code}</option>)}</select></label>
                  <label className="text-sm font-medium">{labels.to}<select value={to} onChange={(event) => setTo(event.target.value)} className="mt-2 w-full rounded-xl border border-current/15 bg-transparent px-4 py-3">{Object.keys(rates).map((code) => <option key={code} value={code} className="text-zinc-900">{code}</option>)}</select></label>
                </div>
                <div className="mt-5 rounded-2xl bg-amber-400/10 p-5"><p className="text-sm opacity-70">{labels.approximateResult}</p><p className="mt-1 text-3xl font-bold">{currency(convertedValue, to)}</p></div>
                <p className="mt-3 text-xs leading-5 text-zinc-500">{labels.fixedRates}</p>
              </div>
            ) : template.kind === "weather" ? (
              <div className={`rounded-3xl border p-5 sm:p-7 ${darkDesign ? "border-white/10 bg-zinc-900" : "border-zinc-200 bg-white"}`}>
                <div className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-xs font-semibold uppercase tracking-wider text-amber-600">{labels.weatherDemo}</p><h3 className="mt-1 text-xl font-bold">{labels.illustrativeConditions}</h3></div><select aria-label={labels.selectCity} value={city} onChange={(event) => setCity(event.target.value)} className="rounded-xl border border-current/15 bg-transparent px-3 py-2 text-sm"><option className="text-zinc-900">Valença, RJ</option><option className="text-zinc-900">Rio de Janeiro, RJ</option><option className="text-zinc-900">São Paulo, SP</option></select></div>
                <div className="mt-6 rounded-2xl bg-gradient-to-br from-sky-400/20 to-blue-500/10 p-6"><p className="text-sm opacity-70">{city}</p><div className="mt-4 flex items-end justify-between"><div><p className="text-5xl font-bold">{city.startsWith("Valença") ? "26°" : city.startsWith("Rio") ? "29°" : "22°"}</p><p className="mt-2 text-sm">{labels.partlyCloudy}</p></div><span className="text-5xl" aria-hidden="true">☀</span></div></div>
                <div className="mt-4 grid grid-cols-3 gap-3">{[`${labels.today} · 26°`, `${labels.tomorrow} · 24°`, `${labels.later} · 27°`].map((day) => <div key={day} className="rounded-xl border border-current/10 p-3 text-center text-xs">{day}</div>)}</div>
                <p className="mt-4 text-xs text-zinc-500">{labels.fictionalWeather}</p>
              </div>
            ) : template.kind === "blog" ? (
              <div className={`rounded-3xl border p-5 sm:p-7 ${darkDesign ? "border-white/10 bg-zinc-900" : "border-zinc-200 bg-white"}`}>
                <p className="text-xs font-semibold uppercase tracking-wider text-amber-600">{labels.editorialArea}</p><h3 className="mt-1 text-xl font-bold">{labels.notesArticles}</h3>
                <div className="relative mt-4"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 opacity-50" aria-hidden="true" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={labels.searchArticle} className="w-full rounded-xl border border-current/15 bg-transparent py-3 pl-10 pr-3 text-sm" /></div>
                <div className="mt-3 flex flex-wrap gap-2">{articleFilters.map(({ value, label }) => <button key={value} type="button" onClick={() => setFilter(value)} aria-pressed={filter === value} className={`rounded-full border px-3 py-1.5 text-xs ${filter === value ? "border-amber-400 bg-amber-400 text-zinc-950" : "border-current/15"}`}>{label}</button>)}</div>
                <div className="mt-4 space-y-3">{filteredArticles.map((article) => <article key={article.categoryKey} className="rounded-xl border border-current/10 p-4"><div className="flex items-center justify-between gap-3 text-xs text-amber-600"><span>{categoryLabel(article.categoryKey)}</span><span>{article.read}</span></div><h4 className="mt-2 font-semibold">{isEn ? article.titleEn : article.title}</h4></article>)}{!filteredArticles.length && <p className="py-6 text-center text-sm opacity-60">{labels.noArticles}</p>}</div>
                <p className="mt-4 text-xs text-zinc-500">{labels.fictionalArticles}</p>
              </div>
            ) : template.kind === "catalog" || template.kind === "directory" ? (
              <div className={`rounded-3xl border p-5 sm:p-7 ${darkDesign ? "border-white/10 bg-zinc-900" : "border-zinc-200 bg-white"}`}>
                <p className="text-xs font-semibold uppercase tracking-wider text-amber-600">{labels.interactiveCatalog}</p><h3 className="mt-1 text-xl font-bold">{labels.exploreRecords}</h3>
                <div className="relative mt-4"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 opacity-50" aria-hidden="true" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={labels.searchName} className="w-full rounded-xl border border-current/15 bg-transparent py-3 pl-10 pr-3 text-sm" /></div>
                <div className="mt-3 flex flex-wrap gap-2">{habitatFilters.map(({ value, label }) => <button key={value} type="button" onClick={() => setFilter(value)} aria-pressed={filter === value} className={`rounded-full border px-3 py-1.5 text-xs ${filter === value ? "border-amber-400 bg-amber-400 text-zinc-950" : "border-current/15"}`}>{label}</button>)}</div>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">{filteredCatalog.map((item) => <article key={item.name} className="rounded-xl border border-current/10 p-4"><div className="flex h-20 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500/20 to-emerald-400/10 text-2xl font-bold">{item.name.slice(0,1)}</div><h4 className="mt-3 font-semibold">{item.name}</h4><p className="mt-1 text-xs opacity-60">{habitatLabel(item.groupKey)} · {catalogDetails[item.name] ?? ""}</p></article>)}</div>
                {!filteredCatalog.length && <p className="py-6 text-center text-sm opacity-60">{labels.noRecords}</p>}
                <p className="mt-4 text-xs text-zinc-500">{labels.fictionalRecords}</p>
              </div>
            ) : template.kind === "crypto" || template.kind === "industrial" || template.kind === "learning" ? (
              <div className={`rounded-3xl border p-5 sm:p-7 ${darkDesign ? "border-white/10 bg-zinc-900" : "border-zinc-200 bg-white"}`}>
                <div className="flex items-center justify-between gap-3"><div><p className="text-xs font-semibold uppercase tracking-wider text-amber-600">{labels.demoPanel}</p><h3 className="mt-1 text-xl font-bold">{labels.overview}</h3></div><span className="rounded-full bg-amber-400/10 px-3 py-1 text-xs text-amber-600">{labels.demo}</span></div>
                <div className="mt-5 grid gap-3 sm:grid-cols-3">{(template.kind === "crypto"
                  ? [[metrics.assets, metrics.assetsValue], [metrics.variation, metrics.variationValue], [metrics.market, metrics.marketValue]]
                  : template.kind === "industrial"
                    ? [[metrics.equipment, metrics.equipmentValue], [metrics.availability, metrics.availabilityValue], [metrics.alerts, metrics.alertsValue]]
                    : [[metrics.courses, metrics.coursesValue], [metrics.progress, metrics.progressValue], [metrics.hours, metrics.hoursValue]]
                ).map(([label, value]) => <div key={label} className="rounded-2xl border border-current/10 p-4"><p className="text-xs opacity-60">{label}</p><p className="mt-2 text-xl font-bold">{value}</p></div>)}</div>
                <div className="mt-4 rounded-2xl border border-current/10 p-4"><p className="text-sm font-semibold">{labels.recentActivity}</p><div className="mt-4 space-y-3">{template.features.map((feature, index) => <div key={feature} className="flex items-center gap-3 text-sm"><span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-400/15 text-amber-600"><Check className="h-4 w-4" aria-hidden="true" /></span><span>{feature}</span><span className="ml-auto text-xs opacity-50">0{index + 1}</span></div>)}</div></div>
                <p className="mt-4 text-xs text-zinc-500">{labels.simulatedIndicators}</p>
              </div>
            ) : (
              <div className={`rounded-3xl border p-5 sm:p-7 ${darkDesign ? "border-white/10 bg-zinc-900" : "border-zinc-200 bg-white"}`}>
                <p className="text-xs font-semibold uppercase tracking-wider text-amber-600">{labels.pageContent}</p><h3 className="mt-1 text-xl font-bold">{labels.includedComponents}</h3>
                <div className="mt-5 space-y-3">{template.features.map((feature, index) => <div key={feature} className="flex items-start gap-3 rounded-2xl border border-current/10 p-4"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-amber-400/15 text-sm font-bold text-amber-600">0{index + 1}</span><div><p className="font-semibold">{feature}</p><p className="mt-1 text-xs leading-5 opacity-60">{labels.illustrativeBlock}</p></div></div>)}</div>
                <div className="mt-5 rounded-2xl bg-current/[0.04] p-4"><div className="flex items-center gap-2 text-sm font-semibold"><CircleHelp className="h-4 w-4 text-amber-600" aria-hidden="true" /> {labels.functionalPreview}</div><p className="mt-2 text-sm leading-6 opacity-70">{labels.externalNotice}</p></div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="border-t border-current/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-12 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div><p className="text-xs font-semibold uppercase tracking-[0.22em] text-amber-600">{labels.nextStep}</p><h2 className="mt-2 text-2xl font-bold">{labels.adaptConcept}</h2><p className="mt-2 max-w-xl text-sm leading-6 opacity-70">{labels.nextStepDescription}</p></div>
          <Link href="/#contato" className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-400 px-5 py-3 text-sm font-bold text-zinc-950 hover:bg-amber-300">{labels.discussProject} <ExternalLink className="h-4 w-4" aria-hidden="true" /></Link>
        </div>
      </section>

      {notice ? (
        <div role="status" className="fixed bottom-4 left-4 right-4 z-50 mx-auto flex max-w-xl items-start gap-3 rounded-2xl border border-amber-500/30 bg-zinc-950 p-4 text-sm text-white shadow-2xl">
          <Check className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
          <p className="flex-1 leading-6">{notice}</p>
          <button type="button" onClick={() => setNotice("")} className="rounded-full px-2 py-1 text-zinc-300 hover:bg-white/10">{labels.close}</button>
        </div>
      ) : null}
    </main>
  );
}
