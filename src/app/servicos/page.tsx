import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ServicesSection } from "@/components/services-section";

export const metadata: Metadata = {
  title: "Desenvolvimento web e integrações | Kadu Dev",
  description:
    "Sites, aplicações web, dashboards, APIs e integrações para simplificar processos e organizar a operação.",
  alternates: { canonical: "/servicos" },
  openGraph: {
    title: "Desenvolvimento web e integrações | Kadu Dev",
    description:
      "Desenvolvimento de sites, sistemas internos, APIs, automações e integrações.",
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