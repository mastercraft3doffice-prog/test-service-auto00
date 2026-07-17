import type { DeepPartial, SectionId, SiteConfig } from "./site.types";

/** Ordinea implicită pentru layout-ul orientat spre conversie. */
export const DEFAULT_CONVERSION_ORDER: SectionId[] = [
  "hero",
  "services",
  "benefits",
  "faq",
  "cta",
  "contact",
];

/** Ordinea implicită pentru layout-ul orientat spre prezentarea experienței. */
export const DEFAULT_EXPERIENCE_ORDER: SectionId[] = [
  "hero",
  "about",
  "services",
  "gallery",
  "benefits",
  "faq",
  "contact",
];

/** Vizibilitatea implicită; presetul și clientul pot suprascrie fiecare valoare. */
export const DEFAULT_SECTIONS: Record<SectionId, boolean> = {
  hero: true,
  services: true,
  about: true,
  benefits: true,
  gallery: false,
  testimonials: false,
  faq: true,
  cta: true,
  contact: true,
};

/**
 * Strat de bază neutru. Nu reprezintă o companie reală și nu conține
 * statistici, certificări, garanții, testimoniale sau promisiuni comerciale.
 */
export const DEFAULT_SITE_CONFIG: DeepPartial<SiteConfig> = {
  layout: "conversion",
  theme: "light-professional",
  serviceVariant: "grid",
  sections: DEFAULT_SECTIONS,
  links: {
    primary: { label: "Contact", href: "#contact" },
    secondary: { label: "Servicii", href: "#services" },
    social: [],
    legal: [],
  },
  company: {
    name: "Site demonstrativ",
    shortName: "Demo",
    legalName: "",
    tagline: "Prezentare servicii",
    description: "Configurație neutră pentru verificarea tehnică a template-ului.",
  },
  contact: {
    phone: "",
    phoneDisplay: "",
    email: "",
    address: "",
    city: "",
    country: "România",
    availability: "",
  },
  seo: {
    locale: "ro_RO",
    title: "Site demonstrativ",
    description: "Configurație neutră pentru verificarea tehnică a template-ului.",
    canonicalUrl: "https://example.invalid",
  },
  hero: {
    eyebrow: "Prezentare",
    title: "Site demonstrativ",
    accent: "configurabil",
    body: "Conținutul final se completează exclusiv din configurația clientului.",
    primaryCta: "Contact",
    secondaryCta: "Servicii",
    media: {
      alt: "Spațiu rezervat imaginii principale",
      label: "Imagine principală",
    },
    proof: [],
  },
  services: {
    eyebrow: "Servicii",
    title: "Servicii disponibile",
    intro: "Lista finală se completează din configurația clientului.",
    items: [],
  },
  about: {
    eyebrow: "Despre",
    title: "Despre companie",
    body: "Prezentarea finală se completează din configurația clientului.",
    facts: [],
    media: {
      alt: "Spațiu rezervat imaginii secțiunii despre",
      label: "Imagine despre",
    },
  },
  benefits: {
    eyebrow: "Beneficii",
    title: "Beneficii",
    items: [],
  },
  gallery: {
    eyebrow: "Galerie",
    title: "Galerie",
    items: [],
  },
  testimonials: {
    eyebrow: "Recenzii",
    title: "Recenzii verificate",
    disclosure: "Sunt afișate numai recenzii furnizate și aprobate de client.",
    items: [],
  },
  faq: {
    eyebrow: "Întrebări frecvente",
    title: "Întrebări frecvente",
    items: [],
  },
  cta: {
    eyebrow: "Contact",
    title: "Solicită informații",
    body: "Folosește datele de contact confirmate de client.",
    buttonLabel: "Contact",
  },
  contactSection: {
    eyebrow: "Contact",
    title: "Date de contact",
    body: "Datele finale se completează din configurația clientului.",
    phoneLabel: "Telefon",
    emailLabel: "E-mail",
    addressLabel: "Adresă",
  },
  footer: {
    summary: "Prezentare generală a companiei și serviciilor sale.",
    copyright: "Toate drepturile rezervate.",
  },
};
