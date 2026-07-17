import type { ThemeId } from "./design-tokens";

/**
 * Permite override-uri parțiale la orice nivel al configurației.
 * Array-urile rămân valori complete și sunt înlocuite integral la merge.
 */
export type DeepPartial<T> = T extends readonly unknown[]
  ? T
  : T extends object
    ? { [P in keyof T]?: DeepPartial<T[P]> }
    : T;

export type LayoutId = "conversion" | "experience";
export type ServiceVariant = "grid" | "list";

export type { SemanticColorTokens, ThemeId } from "./design-tokens";

export const PRESET_IDS = [
  "auto-service",
  "guesthouse",
  "restaurant",
  "medical",
  "fitness",
] as const;
export type PresetId = (typeof PRESET_IDS)[number];

export type SectionId =
  | "hero"
  | "services"
  | "about"
  | "benefits"
  | "gallery"
  | "testimonials"
  | "faq"
  | "cta"
  | "contact";

export type LinkConfig = {
  label: string;
  href: string;
  external?: boolean;
};

export type MediaConfig = {
  src?: string;
  alt: string;
  label: string;
};

export type ServiceConfig = {
  title: string;
  description: string;
  eyebrow: string;
  icon: "tool" | "bed" | "utensils" | "medical" | "activity" | "sparkles";
  media?: MediaConfig;
  details?: string[];
};

export type TestimonialConfig = {
  quote: string;
  author: string;
  context?: string;
  sourceUrl?: string;
};

export type FaqItemConfig = {
  question: string;
  answer: string;
};

export type SiteConfig = {
  preset: PresetId;
  layout: LayoutId;
  company: {
    name: string;
    shortName: string;
    legalName: string;
    tagline: string;
    description: string;
    logoSrc?: string;
  };
  contact: {
    phone: string;
    phoneDisplay: string;
    email: string;
    address: string;
    city: string;
    country: string;
    availability: string;
    googleMapsUrl?: string;
    availabilityUrl?: string;
  };
  seo: {
    title: string;
    description: string;
    canonicalUrl: string;
    locale: string;
    ogImage?: string;
  };
  theme: ThemeId;
  links: {
    primary: LinkConfig;
    secondary: LinkConfig;
    social: LinkConfig[];
    legal: LinkConfig[];
  };
  sections: Record<SectionId, boolean>;
  layoutOrder: SectionId[];
  serviceVariant: ServiceVariant;
  navigation: Array<{ section: SectionId; label: string }>;
  hero: {
    eyebrow: string;
    title: string;
    accent: string;
    body: string;
    primaryCta: string;
    secondaryCta: string;
    media: MediaConfig;
    proof: Array<{ value: string; label: string }>;
  };
  services: {
    eyebrow: string;
    title: string;
    intro: string;
    items: ServiceConfig[];
  };
  about: {
    eyebrow: string;
    title: string;
    body: string;
    facts: Array<{ label: string; value: string }>;
    media: MediaConfig;
  };
  benefits: {
    eyebrow: string;
    title: string;
    items: Array<{ title: string; description: string }>;
  };
  gallery: {
    eyebrow: string;
    title: string;
    items: MediaConfig[];
  };
  testimonials: {
    eyebrow: string;
    title: string;
    disclosure: string;
    items: TestimonialConfig[];
  };
  faq: {
    eyebrow: string;
    title: string;
    items: FaqItemConfig[];
  };
  cta: {
    eyebrow: string;
    title: string;
    body: string;
    buttonLabel: string;
  };
  contactSection: {
    eyebrow: string;
    title: string;
    body: string;
    phoneLabel: string;
    emailLabel: string;
    addressLabel: string;
  };
  footer: {
    summary: string;
    copyright: string;
  };
};
