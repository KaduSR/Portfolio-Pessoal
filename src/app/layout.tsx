import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter, Space_Grotesk } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { LanguageProvider } from "@/lib/i18n/context";
import "./globals.css";

const baseMetadata = {
  title: "Kadu Ribeiro | AI Engineer, AI Integration e Full Stack",
  description: "Portfólio de Kadu Ribeiro, AI Engineer especializado em integração de LLMs, RAG, aplicações Full Stack, APIs, automação e sistemas inteligentes.",
};

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space" });

export const metadata: Metadata = {
  metadataBase: new URL("https://kadudev.com"),
  title: baseMetadata.title,
  description: baseMetadata.description,
  keywords: [
    "Kadu Ribeiro",
    "Kadu Dev",
    "AI Engineer",
    "AI Engineering",
    "AI Integration",
    "LLM Integration",
    "RAG Development",
    "Full Stack Developer",
    "Desenvolvedor Full Stack",
    "Inteligência Artificial aplicada",
    "Automação de processos",
    "React",
    "Next.js",
    "Node.js",
    "TypeScript",
    "Portfólio de tecnologia",
    "Brasil",
  ],
  authors: [{ name: "Kadu Ribeiro", url: "https://kadudev.com" }],
  creator: "Kadu Ribeiro",
  publisher: "Kadu Dev",
  category: "technology",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "Kadu Ribeiro | AI Engineer & Full Stack Developer",
    description:
      "AI Engineering, integração de LLMs, RAG, aplicações Full Stack e automação para resolver problemas reais de negócio.",
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: "Kadu Dev",
    images: [
      {
        url: "/og/portfolio-preview.png",
        width: 1200,
        height: 630,
        alt: "Kadu Dev — AI Engineering, integração de LLMs e desenvolvimento Full Stack",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kadu Ribeiro | AI Engineer & Full Stack Developer",
    description:
      "AI Engineering, integração de LLMs, RAG, aplicações Full Stack e automação para resolver problemas reais de negócio.",
    images: [
      {
        url: "/og/portfolio-preview.png",
        alt: "Kadu Dev — AI Engineering, LLMs e desenvolvimento Full Stack",
      },
    ],
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={`${inter.variable} ${spaceGrotesk.variable} antialiased`}>
        <ThemeProvider>
          <LanguageProvider>{children}</LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
