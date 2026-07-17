import type { LinkConfig, SectionId, SiteConfig } from "@/config/site.types";

export const allSections: Record<SectionId, boolean> = {
  hero: true,
  services: true,
  about: true,
  benefits: true,
  gallery: true,
  testimonials: false,
  faq: true,
  cta: true,
  contact: true,
};

export const neutralLinks: SiteConfig["links"] = {
  primary: { label: "Request details", href: "#contact" },
  secondary: { label: "Explore services", href: "#services" },
  social: [] as LinkConfig[],
  legal: [] as LinkConfig[],
};
