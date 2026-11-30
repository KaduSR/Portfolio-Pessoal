"use client";

import { useContent } from "@/lib/i18n/hooks";
import { useLanguage } from "@/lib/i18n/context";
import { getCommitMetadata } from "@/lib/commit-metadata";
import Link from "next/link";
import { useMemo } from "react";
import { GitCommitHorizontal } from "lucide-react";

const commitCount = process.env.NEXT_PUBLIC_BUILD_COMMIT_COUNT;
const commitHash = process.env.NEXT_PUBLIC_BUILD_COMMIT_HASH;
const commitDate = process.env.NEXT_PUBLIC_BUILD_COMMIT_DATE;

export function SiteFooter() {
  const { contactLinks, ui } = useContent();
  const { language } = useLanguage();
  // Bloco de commit só aparece com contagem, hash e data válidos; caso contrário é omitido.
  const commit = useMemo(
    () =>
      getCommitMetadata(
        { count: commitCount, hash: commitHash, date: commitDate },
        language === "en" ? "en-US" : "pt-BR",
      ),
    [language],
  );
  return (
    <footer className="border-t border-zinc-200 bg-zinc-50 py-8 dark:border-white/10 dark:bg-zinc-950">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 px-4 text-sm text-zinc-600 dark:text-zinc-400 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <p>{ui.footer.copyright}</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/politica-de-privacidade" className="transition hover:text-amber-700 dark:hover:text-amber-300">
              {ui.footer.privacy}
            </Link>
            <Link href="/termos-de-servico" className="transition hover:text-amber-700 dark:hover:text-amber-300">
              {ui.footer.terms}
            </Link>
            {contactLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.label !== "Email" ? "_blank" : undefined}
                rel={item.label !== "Email" ? "noreferrer" : undefined}
                className="transition hover:text-amber-700 dark:hover:text-amber-300"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
        {commit && (
          <a
            href={`https://github.com/KaduSR/Portfolio-Pessoal/commit/${commit.hash}`}
            target="_blank"
            rel="noreferrer"
            className="group flex w-fit flex-wrap items-center gap-x-2 gap-y-1 rounded-full border border-zinc-200 bg-white px-4 py-2 font-mono text-xs text-zinc-600 transition hover:border-amber-500/40 hover:text-amber-700 dark:border-white/10 dark:bg-white/5 dark:text-zinc-400 dark:hover:text-amber-300"
            aria-label={ui.footer.commitAria(commit.count, commit.hash, commit.formattedDate)}
          >
            <GitCommitHorizontal className="h-4 w-4 text-amber-600 dark:text-amber-300" />
            <span>{commit.count} {ui.footer.commits}</span>
            <span aria-hidden="true">·</span>
            <span>{ui.footer.revision} {commit.hash}</span>
            <span aria-hidden="true">·</span>
            <span>{ui.footer.updated} {commit.formattedDate}</span>
          </a>
        )}
      </div>
    </footer>
  );
}
