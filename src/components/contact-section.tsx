import { useContent } from "@/lib/i18n/hooks";
import { ArrowRight, Mail, MessageCircle } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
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

        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <GlassCard>
            <div className="flex h-full flex-col justify-between gap-8">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-sm text-zinc-700 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  {ui.contactSection.quickResponse}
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
                    className="flex items-center justify-between rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm font-medium text-zinc-950 transition hover:border-amber-400/50 dark:border-white/10 dark:bg-black/20 dark:text-white"
                  >
                    <span className="inline-flex items-center gap-2">
                      {item.label === "Email" ? <Mail className="h-4 w-4" aria-hidden="true" /> : null}
                      {item.label === "WhatsApp" ? <MessageCircle className="h-4 w-4" aria-hidden="true" /> : null}
                      {item.label}
                    </span>
                    <ArrowRight className="h-4 w-4 text-zinc-500" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </GlassCard>

          <GlassCard>
            <ContactForm />
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
