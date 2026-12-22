export interface Project {
  title: string;
  category: string;
  year: string;
  summary: string;
  description: string;
  image: string;
  imageAlt: string;
  tech: string[];
  live?: string;
  github?: string;
  accent: string;
  ctaLabel?: string;
}
