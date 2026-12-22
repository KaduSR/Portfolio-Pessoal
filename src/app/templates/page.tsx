import type { Metadata } from "next";
import { PortfolioDemos } from "@/components/portfolio-demos";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { TemplateCatalog } from "@/components/template-catalog";

export const metadata: Metadata = {
  title: "Templates e demonstrações | Kadu Dev",
  description:
    "Explore conceitos de interfaces e aplicações full-stack com demonstrações preparadas para publicação.",
  alternates: { canonical: "/templates" },
  openGraph: {
    title: "Templates e demonstrações | Kadu Dev",
    description: "Uma biblioteca de conceitos digitais e estudos de aplicações full-stack.",
    url: "/templates",
    type: "website",
  },
};

export default function TemplatesPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <TemplateCatalog />
        <PortfolioDemos />
      </main>
      <SiteFooter />
    </>
  );
}
