"use client";

import { ArrowUpRight, Code2, Server } from "lucide-react";
import { useIsEnglish } from "@/lib/i18n/hooks";

const demos = [
  {
    title: "FastOrder AI",
    titleEn: "FastOrder AI",
    description:
      "Cardápio digital com navegação por categorias, detalhes de produtos, sacola no cliente e gravação de pedidos no PostgreSQL. Apesar do nome, a versão atual ainda não integra um modelo de IA.",
    descriptionEn:
      "A digital menu with category navigation, product details, a client-side cart and order persistence in PostgreSQL. Despite its name, the current version does not yet integrate an AI model.",
    stack: ["Next.js 15", "React 19", "Prisma 6", "PostgreSQL"],
    source: "https://github.com/KaduSR/fastorder-ai",
    base: "https://github.com/fullstackclubeducacao/fullstackweek-donalds/tree/aula-03",
    status: "Preparação de publicação",
    statusEn: "Deployment preparation",
  },
  {
    title: "BarberSync AI",
    titleEn: "BarberSync AI",
    description:
      "Plataforma de descoberta de barbearias e agendamento. O agente usa OpenAI para pesquisar estabelecimentos, consultar horários e iniciar reservas. Login Google e pagamentos Stripe dependem de credenciais externas.",
    descriptionEn:
      "A barbershop discovery and booking platform. Its OpenAI agent searches shops, checks availability and initiates bookings. Google sign-in and Stripe payments require external credentials.",
    stack: ["Next.js 16", "React 19", "Prisma 7", "Better Auth", "OpenAI", "Stripe"],
    source: "https://github.com/KaduSR/barbersync-ai",
    base: "https://github.com/fullstackclubeducacao/fullstackweekend-aparatus",
    status: "Preparação de publicação",
    statusEn: "Deployment preparation",
  },
];

export function PortfolioDemos() {
  const isEnglish = useIsEnglish();

  return (
    <section className="border-y border-zinc-200 bg-zinc-50 dark:border-white/10 dark:bg-zinc-950">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-amber-700 dark:text-amber-300">
            {isEnglish ? "FULL-STACK LAB" : "LABORATÓRIO FULL STACK"}
          </p>
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-3xl">
            {isEnglish ? "Independent application demos" : "Demonstrações de aplicações"}
          </h2>
          <p className="mt-3 text-sm leading-7 text-zinc-600 dark:text-zinc-300 sm:text-base">
            {isEnglish
              ? "Two independent full-stack projects being prepared for public demos. Live links will be enabled after deployment and end-to-end checks."
              : "Dois projetos full-stack independentes em preparação para demonstração pública. Os links de acesso serão liberados depois da publicação e dos testes ponta a ponta."}
          </p>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {demos.map((demo) => (
            <article
              key={demo.source}
              className="flex h-full flex-col rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-zinc-900 sm:p-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-400/10 px-3 py-1.5 text-xs font-semibold text-amber-800 dark:text-amber-200">
                  <Server className="h-3.5 w-3.5" aria-hidden="true" />
                  {isEnglish ? demo.statusEn : demo.status}
                </span>
                <Code2 className="h-5 w-5 text-zinc-400" aria-hidden="true" />
              </div>

              <h3 className="mt-5 text-xl font-bold text-zinc-950 dark:text-white">
                {isEnglish ? demo.titleEn : demo.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-7 text-zinc-600 dark:text-zinc-300">
                {isEnglish ? demo.descriptionEn : demo.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {demo.stack.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-lg border border-zinc-200 px-2.5 py-1 text-xs text-zinc-600 dark:border-white/10 dark:text-zinc-300"
                  >
                    {technology}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm font-semibold">
                <a
                  href={demo.source}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-zinc-900 underline decoration-amber-500 underline-offset-4 transition hover:text-amber-700 dark:text-white dark:hover:text-amber-300"
                >
                  {isEnglish ? "View repository" : "Ver repositório"}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={demo.base}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-zinc-600 underline decoration-zinc-300 underline-offset-4 transition hover:text-zinc-950 dark:text-zinc-400 dark:decoration-zinc-700 dark:hover:text-white"
                >
                  {isEnglish ? "Reference project" : "Projeto de referência"}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-6 max-w-4xl text-xs leading-6 text-zinc-500 dark:text-zinc-400">
          {isEnglish
            ? "These are study projects adapted from educational material by Fullstack Club Educação. They are not client deliveries or a commercial partnership; original references are credited on each project."
            : "São projetos de estudo adaptados de materiais educacionais da Fullstack Club Educação. Não são entregas para clientes nem representam parceria comercial; os materiais de referência estão identificados em cada projeto."}
        </p>
      </div>
    </section>
  );
}
