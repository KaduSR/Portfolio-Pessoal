import type { MetadataRoute } from "next";
import { siteTemplates } from "@/lib/templates";

export const dynamic = "force-static";

const staticPages = [
  { path: "", changeFrequency: "monthly" as const, priority: 1 },
  { path: "/servicos", changeFrequency: "monthly" as const, priority: 0.9 },
  { path: "/templates", changeFrequency: "monthly" as const, priority: 0.8 },
  { path: "/politica-de-privacidade", changeFrequency: "yearly" as const, priority: 0.2 },
  { path: "/termos-de-servico", changeFrequency: "yearly" as const, priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const templatePages = siteTemplates.map((template) => ({
    path: `/templates/${template.slug}`,
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));

  return [...staticPages, ...templatePages].map(({ path, changeFrequency, priority }) => ({
    url: `https://kadudev.com${path}`,
    changeFrequency,
    priority,
  }));
}
