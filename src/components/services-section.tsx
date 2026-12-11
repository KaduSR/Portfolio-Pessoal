"use client";

import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Check,
  LayoutTemplate,
  MessageCircle,
  Sparkles,
  Workflow,
} from "lucide-react";
import { useContent } from "@/lib/i18n/hooks";
import { useLanguage } from "@/lib/i18n/context";
import { GlassCard, SectionHeading } from "@/components/section-heading";

const serviceIcons = [Bot, Workflow, Sparkles, LayoutTemplate];

export function ServicesSection() {
  const { contactLinks, projects, ui } = useContent();
  const { language } = useLanguage();
  const services = ui.services;
  const whatsapp = contactLinks.find((item) => item.label === "WhatsApp");
  const whatsappUrl =
    whatsapp?.href ?? "https://wa.me/5524992175577";
  const message =
    language === "pt"
      ? "Olá, eu quero solicitar um diagnóstico para o meu negócio."
      : "Hello, I would like to request a diagnostic for my business.";
  const whatsappLink = `${whatsappUrl}${whatsappUrl.includes("?") ? "&" : "?"}text=${encodeURIComponent(
    message,
  )}`;
  const proofProjects = projects.slice(0, 3);

  return (
    <div className="overflow-hidden">
      <section className="relative overflow-hidden pt-12 pb-20 sm:pt-16 lg:pt-24 lg:pb-28">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-amber-500/10 blur-[120px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-amber-400/10 blur-[120px]" />
        </div>

        <div className="mx-auto grid w-full max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:px-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-100/70 px-4 py-2 text-sm text-amber-900 backdrop-blur-sm dark:border-amber-300/20 dark:bg-amber-400/10 dark:text-amber-200">
              <Sparkles className="h-4 w-4" />
              {services.eyebrow}
            </div>

            <h1 className="mt-6 max-w-4xl text-4xl font-black tracking-tight text-zinc-950 sm:text-5xl lg:text-6xl leading-[1.08] dark:text-white">
              {services.title}
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
              {services.description}
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-400 px-6 py-3 font-semibold text-zinc-950 transition-all hover:bg-amber-300 hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(251,191,36,0.3)]"
              >
                <MessageCircle className="h-4 w-4" />
                {services.ctaWhatsapp}
              </a>
              <Link
                href="/#projetos"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-zinc-300 bg-white/80 px-6 py-3 font-semibold text-zinc-950 transition-all hover:scale-105 hover:border-amber-600/50 hover:bg-zinc-100 active:scale-95 backdrop-blur-sm dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:border-amber-400/40 dark:hover:bg-white/10"
              >
                {services.ctaProjects}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {[
                language === "pt" ? "WhatsApp" : "WhatsApp",
                language === "pt" ? "Automação" : "Automation",
                language === "pt" ? "CRM" : "CRM",
                language === "pt" ? "IA" : "AI",
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-zinc-200 bg-white/80 px-3 py-1.5 text-xs font-medium text-zinc-700 backdrop-blur-sm dark:border-white/10 dark:bg-white/5 dark:text-zinc-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 rounded-[2rem] bg-amber-400/15 blur-2xl" />
            <GlassCard className="relative p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-400/15 text-amber-700 dark:bg-amber-400/10 dark:text-amber-300">
                  <Bot className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-semibold text-zinc-950 dark:text-white">
                    {language === "pt"
                      ? "Atendimento + automação"
                      : "Support + automation"}
                  </p>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">
                    {language === "pt"
                      ? "Um fluxo claro do primeiro contato à ação."
                      : "A clear path from first contact to action."}
                  </p>
                </div>
              </div>

              <ul className="mt-6 space-y-4">
                {[
                  language === "pt"
                    ? "Responde sem esperar horário comercial."
                    : "Replies without waiting for business hours.",
                  language === "pt"
                    ? "Qualifica antes de levar para uma pessoa."
                    : "Qualifies before handing off to a person.",
                  language === "pt"
                    ? "Mantém o histórico e o próximo passo registrados."
                    : "Keeps the history and next step recorded.",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-sm leading-6 text-zinc-700 dark:text-zinc-300"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-400/15 text-amber-700 dark:bg-amber-400/10 dark:text-amber-300">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-6 rounded-2xl border border-amber-500/20 bg-amber-50 p-4 text-sm leading-6 text-amber-950 dark:border-amber-300/20 dark:bg-amber-400/10 dark:text-amber-100">
                {language === "pt"
                  ? "O diagnóstico define o que fazer, o que não fazer e qual é o próximo passo."
                  : "The diagnosis defines what to do, what not to do and the next step."}
              </div>
            </GlassCard>
          </div>
        </div>
      </section>

      <section id="servicos" className="scroll-mt-24 bg-zinc-50 py-20 sm:py-24 dark:bg-zinc-900/50">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={services.eyebrow}
            title={language === "pt" ? "O que eu faço." : "What I do."}
            description={services.description}
          />

          <div className="grid gap-5 md:grid-cols-2">
            {services.services.map((item, index) => {
              const Icon = serviceIcons[index];
              return (
                <GlassCard key={item.title} className="group p-6 transition-all hover:border-amber-500/40 sm:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-400/15 text-amber-700 transition-colors group-hover:bg-amber-400/25 dark:bg-amber-400/10 dark:text-amber-300">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="font-mono text-xs text-zinc-400 dark:text-zinc-500">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-zinc-700 dark:text-zinc-300">
                    {item.description}
                  </p>
                  <ul className="mt-5 space-y-2">
                    {item.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-sm text-zinc-600 dark:text-zinc-400"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={services.howItWorks.eyebrow}
            title={services.howItWorks.title}
            description={services.howItWorks.description}
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.howItWorks.steps.map((step, index) => (
              <div
                key={step.title}
                className="relative rounded-3xl border border-zinc-200 bg-white p-6 dark:border-white/10 dark:bg-white/5"
              >
                <span className="font-mono text-xs font-bold text-amber-700 dark:text-amber-300">
                  0{index + 1}
                </span>
                <h3 className="mt-4 text-lg font-bold text-zinc-950 dark:text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                  {step.description}
                </p>
                {index < services.howItWorks.steps.length - 1 ? (
                  <ArrowRight className="absolute -right-3 top-1/2 hidden h-4 w-4 -translate-y-1/2 text-amber-500 lg:block" />
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-zinc-50 py-20 sm:py-24 dark:bg-zinc-900/50">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={services.forWho.eyebrow}
            title={services.forWho.title}
            description={services.forWho.description}
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.forWho.items.map((item) => (
              <div
                key={item.title}
                className="rounded-3xl border border-zinc-200 bg-white p-6 dark:border-white/10 dark:bg-white/5"
              >
                <h3 className="font-bold text-zinc-950 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={services.proof.eyebrow}
            title={services.proof.title}
            description={services.proof.description}
          />

          <div className="grid gap-5 md:grid-cols-3">
            {proofProjects.map((project, index) => {
              const href = project.live ?? "/#projetos";
              return (
                <div
                  key={project.title}
                  className="flex flex-col rounded-3xl border border-zinc-200 bg-white p-6 dark:border-white/10 dark:bg-white/5"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs text-zinc-400 dark:text-zinc-500">
                      0{index + 1}
                    </span>
                    <span className="rounded-full border border-amber-500/20 bg-amber-50 px-3 py-1 text-xs font-medium text-amber-900 dark:border-amber-300/20 dark:bg-amber-400/10 dark:text-amber-200">
                      {project.category}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold leading-7 text-zinc-950 dark:text-white">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                    {project.summary}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tech.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-zinc-100 px-2.5 py-1 text-xs text-zinc-700 dark:bg-white/5 dark:text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={href}
                    target={project.live ? "_blank" : undefined}
                    rel={project.live ? "noreferrer" : undefined}
                    className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-amber-700 transition hover:text-amber-600 dark:text-amber-300 dark:hover:text-amber-200"
                  >
                    {services.proof.link}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              );
            })}
          </div>

          <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-zinc-200 bg-zinc-50 p-4 text-sm text-zinc-600 sm:flex-row sm:items-center sm:justify-between dark:border-white/10 dark:bg-white/5 dark:text-zinc-400">
            <p>{services.proof.note}</p>
            <Link
              href="/#projetos"
              className="font-semibold text-zinc-950 underline-offset-4 hover:text-amber-700 hover:underline dark:text-white dark:hover:text-amber-300"
            >
              {services.proof.link}
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-zinc-50 py-20 sm:py-24 dark:bg-zinc-900/50">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={services.plans.eyebrow}
            title={services.plans.title}
            description={services.plans.description}
          />

          <div className="grid gap-5 lg:grid-cols-3">
            {services.plans.items.map((item, index) => {
              const featured = index === 1;
              return (
                <div
                  key={item.name}
                  className={`flex flex-col rounded-3xl border p-6 sm:p-8 ${
                    featured
                      ? "border-amber-400/60 bg-amber-50/70 shadow-2xl shadow-amber-500/10 dark:border-amber-300/30 dark:bg-amber-400/10"
                      : "border-zinc-200 bg-white dark:border-white/10 dark:bg-white/5"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-lg font-bold text-zinc-950 dark:text-white">
                      {item.name}
                    </h3>
                    {featured ? (
                      <span className="rounded-full bg-amber-400 px-3 py-1 text-xs font-bold text-zinc-950">
                        {language === "pt" ? "Mais escolhido" : "Most popular"}
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-2 text-sm font-semibold text-amber-700 dark:text-amber-300">
                    {item.price}
                  </p>
                  <p className="mt-2 text-sm leading-7 text-zinc-700 dark:text-zinc-300">
                    {item.description}
                  </p>
                  <ul className="mt-5 space-y-2">
                    {item.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-sm text-zinc-600 dark:text-zinc-400"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noreferrer"
                    className={`mt-auto inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all ${
                      featured
                        ? "bg-amber-400 text-zinc-950 hover:bg-amber-300"
                        : "border border-zinc-300 text-zinc-950 hover:border-amber-600/50 hover:bg-zinc-100 dark:border-white/15 dark:text-white dark:hover:bg-white/10"
                    }`}
                  >
                    {item.cta}
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              );
            })}
          </div>

          <p className="mt-6 text-center text-sm text-zinc-600 dark:text-zinc-400">
            {services.plans.note}
          </p>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={services.faq.eyebrow}
            title={services.faq.title}
            description={services.faq.description}
          />

          <div className="grid gap-4 md:grid-cols-2">
            {services.faq.items.map((item) => (
              <details
                key={item.question}
                className="group rounded-2xl border border-zinc-200 bg-white p-5 open:bg-zinc-50 dark:border-white/10 dark:bg-white/5 dark:open:bg-white/[0.03]"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-zinc-950 [&::-webkit-details-marker]:hidden sm:text-base dark:text-white">
                  {item.question}
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-zinc-200 text-zinc-500 transition group-open:rotate-45 dark:border-white/10 dark:text-zinc-400">
                    <span aria-hidden="true">+</span>
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-7 text-zinc-600 dark:text-zinc-400">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20 pt-4 sm:pb-24">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[2rem] bg-zinc-950 px-6 py-12 text-white sm:px-10 sm:py-16">
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-amber-400/20 blur-3xl" />
            <div className="relative grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-300">
                  {services.cta.eyebrow}
                </p>
                <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
                  {services.cta.title}
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-7 text-zinc-300">
                  {services.cta.description}
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-400 px-6 py-3 font-semibold text-zinc-950 transition-all hover:bg-amber-300 hover:scale-105 active:scale-95"
                >
                  <MessageCircle className="h-4 w-4" />
                  {services.cta.button}
                </a>
                <a
                  href="mailto:kaduribeiro@kadudev.com"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3 font-semibold text-white transition-all hover:border-amber-300/50 hover:bg-white/5"
                >
                  {services.cta.secondary}
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}