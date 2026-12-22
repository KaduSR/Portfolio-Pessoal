"use client";

import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Check,
  Code2,
  LayoutTemplate,
  MessageCircle,
  PanelsTopLeft,
  Workflow,
} from "lucide-react";
import { useContent } from "@/lib/i18n/hooks";
import { GlassCard, SectionHeading } from "@/components/section-heading";

const serviceIcons = [LayoutTemplate, PanelsTopLeft, Code2, Bot];

export function ServicesSection() {
  const { contactLinks, projects, ui } = useContent();
  const services = ui.services;
  const whatsapp = contactLinks.find((item) => item.label === "WhatsApp");
  const whatsappUrl = whatsapp?.href ?? "https://wa.me/5524981721736";
  const message = "Olá, gostaria de conversar sobre um projeto de desenvolvimento web.";
  const whatsappLink = `${whatsappUrl}${whatsappUrl.includes("?") ? "&" : "?"}text=${encodeURIComponent(message)}`;
  const proofProjects = projects.slice(0, 3);

  return (
    <div className="overflow-hidden">
      <section className="border-b border-zinc-200 bg-white py-16 sm:py-20 dark:border-white/10 dark:bg-zinc-950">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:px-8">
          <div>
            <p className="inline-flex items-center rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-sm font-medium text-zinc-700 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300">
              {services.eyebrow}
            </p>
            <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-tight tracking-tight text-zinc-950 sm:text-5xl dark:text-white">
              {services.title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-zinc-600 sm:text-lg dark:text-zinc-400">
              {services.description}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-400 px-6 py-3 font-semibold text-zinc-950 transition hover:bg-amber-300"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                {services.ctaWhatsapp}
              </a>
              <Link
                href="/#projetos"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-zinc-300 px-6 py-3 font-semibold text-zinc-900 transition hover:border-zinc-500 hover:bg-zinc-50 dark:border-white/15 dark:text-white dark:hover:bg-white/5"
              >
                {services.ctaProjects}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-7 flex flex-wrap gap-2">
              {["React · Next.js", "TypeScript", "APIs REST", "Automação"].map((item) => (
                <span key={item} className="rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-600 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-zinc-200 bg-zinc-50 p-6 sm:p-8 dark:border-white/10 dark:bg-white/[0.03]">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-700 dark:text-amber-300">
              {services.howItWorks.eyebrow}
            </p>
            <h2 className="mt-3 text-2xl font-bold text-zinc-950 dark:text-white">
              {services.howItWorks.title}
            </h2>
            <div className="mt-6 space-y-4">
              {services.howItWorks.steps.map((step, index) => (
                <div key={step.title} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-400/20 text-sm font-semibold text-amber-800 dark:text-amber-200">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="font-semibold text-zinc-900 dark:text-white">{step.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-zinc-600 dark:text-zinc-400">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="servicos" className="scroll-mt-24 py-20 sm:py-24">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={services.eyebrow}
            title={services.title}
            description={services.description}
          />
          <div className="grid gap-5 md:grid-cols-2">
            {services.services.map((item, index) => {
              const Icon = serviceIcons[index] ?? Workflow;
              return (
                <GlassCard key={item.title} className="group p-6 transition hover:border-amber-500/40 sm:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-400/15 text-amber-700 dark:text-amber-300">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs text-zinc-400 dark:text-zinc-500">
                      {String(index + 1).padStart(2, "0")}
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
                      <li key={point} className="flex items-start gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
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

      <section className="bg-zinc-50 py-20 sm:py-24 dark:bg-zinc-900/40">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={services.forWho.eyebrow}
            title={services.forWho.title}
            description={services.forWho.description}
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.forWho.items.map((item) => (
              <div key={item.title} className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-white/10 dark:bg-zinc-950">
                <h3 className="font-bold text-zinc-950 dark:text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">{item.description}</p>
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
            {proofProjects.map((project, index) => (
              <article key={project.title} className="flex flex-col rounded-3xl border border-zinc-200 bg-white p-6 dark:border-white/10 dark:bg-white/[0.03]">
                <span className="font-mono text-xs text-zinc-400">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 text-lg font-bold leading-7 text-zinc-950 dark:text-white">{project.title}</h3>
                <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">{project.summary}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tech.slice(0, 3).map((tech) => (
                    <span key={tech} className="rounded-full bg-zinc-100 px-2.5 py-1 text-xs text-zinc-700 dark:bg-white/5 dark:text-zinc-300">
                      {tech}
                    </span>
                  ))}
                </div>
                {project.live ? (
                  <a href={project.live} target="_blank" rel="noreferrer" className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-amber-700 hover:text-amber-600 dark:text-amber-300">
                    {services.proof.link}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <Link href="/#projetos" className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-amber-700 hover:text-amber-600 dark:text-amber-300">
                    {services.proof.link}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-zinc-200 bg-zinc-50 py-16 dark:border-white/10 dark:bg-zinc-900/40">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-700 dark:text-amber-300">{services.cta.eyebrow}</p>
            <h2 className="mt-2 text-2xl font-bold text-zinc-950 dark:text-white">{services.cta.title}</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-600 dark:text-zinc-400">{services.cta.description}</p>
          </div>
          <a href={whatsappLink} target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-amber-400 px-5 py-3 text-sm font-semibold text-zinc-950 hover:bg-amber-300">
            {services.cta.button}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>
    </div>
  );
}
