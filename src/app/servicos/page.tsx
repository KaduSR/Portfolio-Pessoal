import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ServicesSection } from "@/components/services-section";

export const metadata: Metadata = {
  title: "Serviços de IA e automação | Kadu Dev",
  description:
    "Agentes de WhatsApp, automação de follow-up, integração de IA e páginas de captação para negócios que querem reduzir trabalho repetitivo.",
  alternates: { canonical: "/servicos" },
  openGraph: {
    title: "Serviços de IA e automação | Kadu Dev",
    description:
      "Agentes de WhatsApp, automação de follow-up, integração de IA e páginas de captação para negócios.",
    url: "/servicos",
    type: "website",
  },
};

export default function ServicesPage() {
  return (
    <>
      <SiteHeader />
      <main className="overflow-hidden">
        <ServicesSection />
      </main>
      <SiteFooter />
    </>
  );
}