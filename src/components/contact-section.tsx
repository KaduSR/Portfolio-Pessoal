import { useContent } from "@/lib/i18n/hooks";
import { ArrowRight, MessageCircle } from "lucide-react";
import { CentralEmbed } from "@/components/central-embed";
import { GlassCard, SectionHeading } from "@/components/section-heading";

export function ContactSection() {
  const { contactLinks, ui } = useContent();
  return (
    <section id="contato" className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={ui.contactSection.eyebrow}
          title={ui.contactSection.title}
          description={ui.contactSection.description}
        />

        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <GlassCard>
            <div className="flex h-full flex-col justify-between gap-8">
              <div>
                <div className="flex flex-wrap gap-2">
                  <div className="inline-flex items-center gap-2 rounded-full border border-emerald-600/30 bg-emerald-100 px-3 py-1 text-sm text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-300">
                    <MessageCircle className="h-4 w-4" />
                    {ui.contactSection.quickResponse}
                  </div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-blue-600/30 bg-blue-100 px-3 py-1 text-sm text-blue-700 dark:border-blue-400/20 dark:bg-blue-400/10 dark:text-blue-300">
                    {ui.contactSection.international}
                  </div>
                </div>
                <h3 className="mt-5 text-2xl font-bold text-zinc-950 dark:text-white">{ui.contactSection.formTitle}</h3>
                <p className="mt-3 text-sm leading-7 text-zinc-700 dark:text-zinc-300">{ui.contactSection.formDescription}</p>
              </div>

              <div className="space-y-3">
                {contactLinks.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.label !== "Email" ? "_blank" : undefined}
                    rel={item.label !== "Email" ? "noreferrer" : undefined}
                    className="flex items-center justify-between rounded-2xl border border-zinc-200 bg-zinc-100 dark:border-white/10 dark:bg-black/20 px-4 py-3 text-sm font-medium text-zinc-950 dark:text-white transition hover:border-amber-400/40 hover:bg-zinc-200/70 dark:hover:bg-white/5"
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="h-4 w-4 text-amber-700 dark:text-amber-300" />
                  </a>
                ))}
              </div>
            </div>
          </GlassCard>

          <GlassCard>
            <CentralEmbed />
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
