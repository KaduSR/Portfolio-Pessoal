"use client";
import { useContent } from "@/lib/i18n/hooks";
import { useLanguage } from "@/lib/i18n/context";
import { AboutSection } from "@/components/about-section";
import { ContactSection } from "@/components/contact-section";
import { CertificationsSection } from "@/components/certifications-section";
import { Hero } from "@/components/hero";
import { ProjectsSection } from "@/components/projects-section";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  const { siteContent, contactLinks } = useContent();
  const { language } = useLanguage();
  const locale = language === "en" ? "en-US" : "pt-BR";
  const profileName = `${siteContent.name} — ${siteContent.role}`;

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": "https://kadudev.com/#profile",
        url: "https://kadudev.com/",
        name: profileName,
        description: siteContent.description,
        inLanguage: locale,
        isPartOf: { "@id": "https://kadudev.com/#website" },
        mainEntity: { "@id": "https://kadudev.com/#person" },
      },
      {
        "@type": "Person",
        "@id": "https://kadudev.com/#person",
        name: siteContent.name,
        url: "https://kadudev.com/",
        image: "https://kadudev.com/images/profile-suit.jpg",
        jobTitle: "AI Engineer",
        description: siteContent.description,
        email: `mailto:${siteContent.email}`,
        address: {
          "@type": "PostalAddress",
          addressCountry: "BR",
        },
        sameAs: contactLinks
          .filter((link) => link.label !== "Email")
          .map((link) => link.href),
        knowsAbout: [
          "AI Engineering",
          "LLM Integration",
          "RAG Development",
          "Desenvolvimento Full Stack",
          "Inteligência Artificial aplicada",
          "Automação de processos",
          "Integração de sistemas",
          "UX Design",
        ],
      },
      {
        "@type": "WebSite",
        "@id": "https://kadudev.com/#website",
        url: "https://kadudev.com/",
        name: "Kadu Dev",
        description: siteContent.description,
        inLanguage: locale,
        publisher: { "@id": "https://kadudev.com/#person" },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteHeader />
      <main className="overflow-hidden">
        <Reveal>
          <Hero />
        </Reveal>
        <ProjectsSection />
        <AboutSection />
        <CertificationsSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
