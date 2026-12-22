import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Github, Linkedin } from "lucide-react";
import { useContent } from "@/lib/i18n/hooks";

export function Hero() {
  const { highlights, siteContent, ui } = useContent();

  return (
    <section id="home" className="border-b border-zinc-200 bg-white dark:border-white/10 dark:bg-zinc-950">
      <div className="mx-auto grid w-full max-w-7xl gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:px-8 lg:py-24">
        <div className="flex flex-col justify-center">
          <p className="inline-flex w-fit items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-sm font-medium text-zinc-700 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300">
            <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
            {siteContent.role} <span className="text-zinc-400">·</span> {siteContent.location}
          </p>

          <h1 className="mt-6 max-w-3xl text-4xl font-bold leading-tight tracking-tight text-zinc-950 sm:text-5xl lg:text-[3.5rem] dark:text-white">
            {siteContent.headline}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-zinc-600 sm:text-lg dark:text-zinc-400">
            {siteContent.description}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="#projetos"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-400 px-6 py-3 font-semibold text-zinc-950 transition hover:bg-amber-300"
            >
              {ui.hero.projectsCta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="#contato"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-zinc-300 px-6 py-3 font-semibold text-zinc-900 transition hover:border-zinc-500 hover:bg-zinc-50 dark:border-white/15 dark:text-white dark:hover:bg-white/5"
            >
              {ui.hero.contactCta}
            </Link>
          </div>

          <div className="mt-7 flex items-center gap-3">
            <a
              href="https://github.com/KaduSR"
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 text-zinc-700 transition hover:border-amber-500 hover:text-zinc-950 dark:border-white/10 dark:text-zinc-300 dark:hover:text-white"
              aria-label={ui.hero.githubAria}
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/kaduesr/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 text-zinc-700 transition hover:border-amber-500 hover:text-zinc-950 dark:border-white/10 dark:text-zinc-300 dark:hover:text-white"
              aria-label={ui.hero.linkedinAria}
            >
              <Linkedin className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-10 grid gap-3 sm:grid-cols-3">
            {highlights.map((item) => (
              <div key={item.label} className="border-l-2 border-amber-400 pl-4">
                <p className="text-lg font-semibold text-zinc-950 dark:text-white">{item.value}</p>
                <p className="mt-1 text-sm leading-5 text-zinc-600 dark:text-zinc-400">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="min-w-0">
          <div className="overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-100 p-2 shadow-xl shadow-zinc-200/60 dark:border-white/10 dark:bg-zinc-900 dark:shadow-black/20">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-zinc-200 dark:bg-zinc-800">
              <Image
                src="/images/fibernet.png"
                alt="Visão do projeto Fiber NET Telecom"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover object-top"
              />
            </div>
            <div className="flex flex-col gap-2 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500">Projeto em destaque</p>
                <p className="mt-1 text-base font-semibold text-zinc-950 dark:text-white">Fiber NET Telecom</p>
              </div>
              <Link href="#projetos" className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-800 hover:text-amber-700 dark:text-zinc-200 dark:hover:text-amber-300">
                Ver projetos <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
