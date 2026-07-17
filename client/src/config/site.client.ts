import type { DeepPartial, PresetId, SiteConfig } from "./site.types";

export const sitePresetId: PresetId = "auto-service";

export const siteClientConfig: DeepPartial<SiteConfig> = {
  preset: "auto-service",
  layout: "conversion",
  theme: "dark-industrial",
  serviceVariant: "grid",

  company: {
    name: "Meridian Auto Service",
    shortName: "Meridian Auto",
    legalName: "MERIDIAN AUTO SERVICE DEMO S.R.L.",
    tagline: "Diagnostic clar. Lucrări explicate. Mașina pregătită de drum.",
    description:
      "Meridian Auto Service este un concept fictiv de atelier auto creat pentru această demonstrație. Service-ul prezintă lucrări uzuale de întreținere, diagnoză și reparații mecanice întrun format clar și profesionist.",
    logoSrc: "/images/brand/logo-meridian-auto.png",
  },

  contact: {
    phone: "+40700000004",
    phoneDisplay: "+40 700 000 004",
    email: "programari@meridian-auto.example",
    address: "Strada Atelierului 47",
    city: "Sibiu",
    country: "România",
    availability: "Luni–Vineri, 08:00–18:00 · Sâmbătă, 09:00–14:00",
  },

  seo: {
    title: "Meridian Auto Service | Service auto demo în Sibiu",
    description:
      "Service auto demonstrativ din Sibiu pentru diagnoză, întreținere și reparații mecanice, cu programări directe prin WhatsApp.",
    canonicalUrl: "https://meridian-auto.example",
    locale: "ro_RO",
    ogImage: "/images/hero/hero-meridian-auto.jpg",
  },

  links: {
    primary: {
      label: "Solicită o programare",
      href: "https://wa.me/40700000004",
      external: true,
    },
    secondary: {
      label: "Vezi serviciile",
      href: "#services",
    },
    social: [],
    legal: [],
  },

  sections: {
    hero: true,
    services: true,
    about: true,
    benefits: true,
    gallery: true,
    testimonials: false,
    faq: false,
    cta: false,
    contact: true,
  },

  layoutOrder: [
    "hero",
    "services",
    "about",
    "benefits",
    "gallery",
    "contact",
  ],

  navigation: [
    { section: "services", label: "Servicii" },
    { section: "about", label: "Despre atelier" },
    { section: "benefits", label: "Cum lucrăm" },
    { section: "gallery", label: "Galerie" },
    { section: "contact", label: "Programări" },
  ],

  hero: {
    eyebrow: "Service auto · Sibiu",
    title: "Întreținere și reparații",
    accent: "explicate înainte de intervenție",
    body:
      "Descoperă un concept fictiv de service auto, cu programări directe, evaluarea lucrărilor necesare și comunicare clară pe parcursul intervenției.",
    primaryCta: "Solicită o programare",
    secondaryCta: "Vezi serviciile",
    media: {
      src: "/images/hero/hero-meridian-auto.jpg",
      alt: "Automobil verificat într-un atelier auto modern și bine iluminat",
      label: "Meridian Auto Service",
    },
    proof: [],
  },

  services: {
    eyebrow: "Servicii auto",
    title: "Lucrări uzuale pentru întreținerea și funcționarea mașinii",
    intro:
      "Serviciile de mai jos sunt fictive și sunt prezentate exclusiv pentru demonstrarea structurii site-ului. Lucrările necesare și costurile se stabilesc numai după verificarea vehiculului.",
    items: [
      {
        title: "Diagnoză auto",
        eyebrow: "01 / Verificare",
        description:
          "Citirea erorilor disponibile, verificări orientative și identificarea etapelor suplimentare de diagnosticare.",
        icon: "tool",
        media: {
          src: "/images/services/service-diagnoza.webp",
          alt: "Diagnoză auto",
          label: "Diagnoză",
        },
        details: [
          "Citire erori",
          "Verificări funcționale",
          "Explicarea constatărilor",
        ],
      },
      {
        title: "Revizie periodică",
        eyebrow: "02 / Întreținere",
        description:
          "Lucrări periodice de întreținere stabilite în funcție de modelul vehiculului și de piesele aprobate.",
        icon: "tool",
        media: {
          src: "/images/services/service-revizie.jpg",
          alt: "Revizie periodică",
          label: "Revizie",
        },
        details: [
          "Schimb ulei",
          "Înlocuire filtre",
          "Verificări vizuale generale",
        ],
      },
      {
        title: "Sistem de frânare",
        eyebrow: "03 / Siguranță",
        description:
          "Verificarea componentelor sistemului de frânare și înlocuirea pieselor aprobate atunci când este necesar.",
        icon: "tool",
        media: {
          src: "/images/services/service-franare.jpg",
          alt: "Sistem de frânare",
          label: "Frânare",
        },
        details: [
          "Verificare plăcuțe și discuri",
          "Verificare lichid de frână",
          "Înlocuire componente aprobate",
        ],
      },
      {
        title: "Direcție și suspensie",
        eyebrow: "04 / Stabilitate",
        description:
          "Verificarea componentelor care pot influența stabilitatea, confortul și comportamentul vehiculului.",
        icon: "activity",
        media: {
          src: "/images/services/service-directie.jpg",
          alt: "Direcție și suspensie",
          label: "Direcție",
        },
        details: [
          "Verificare articulații",
          "Verificare amortizoare",
          "Identificarea jocurilor mecanice",
        ],
      },
      {
        title: "Climatizare auto",
        eyebrow: "05 / Confort",
        description:
          "Verificări generale pentru sistemul de climatizare și operațiuni compatibile cu echipamentele atelierului.",
        icon: "sparkles",
        media: {
          src: "/images/services/service-climatizare.jpg",
          alt: "Climatizare auto",
          label: "Climatizare",
        },
        details: [
          "Verificare funcționare",
          "Verificare temperatură",
          "Operațiuni stabilite după evaluare",
        ],
      },
      {
        title: "Pregătire pentru sezon",
        eyebrow: "06 / Verificare generală",
        description:
          "Control orientativ al elementelor uzuale înaintea sezonului rece, sezonului cald sau unui drum mai lung.",
        icon: "tool",
        media: {
          src: "/images/services/service-sezon.jpg",
          alt: "Pregătire pentru sezon",
          label: "Sezon",
        },
        details: [
          "Verificare niveluri",
          "Verificare ștergătoare și lumini",
          "Verificare vizuală anvelope",
        ],
      },
    ],
  },

  about: {
    eyebrow: "Despre atelier",
    title: "Un proces organizat, de la constatare la predarea mașinii",
    body:
      "Meridian Auto Service este un proiect fictiv construit în jurul unui proces simplu: programare, verificare, prezentarea lucrărilor propuse și efectuarea intervențiilor aprobate. Informațiile de pe site nu înlocuiesc inspecția tehnică a vehiculului.",
    facts: [
      {
        label: "Tip atelier",
        value: "Mecanică și întreținere auto",
      },
      {
        label: "Programări",
        value: "Telefon și WhatsApp",
      },
      {
        label: "Evaluare",
        value: "După verificarea vehiculului",
      },
    ],
    media: {
      src: "/images/about/about-meridian-auto.jpg",
      alt: "Mecanic care verifică un automobil într-un atelier",
      label: "Atelier auto",
    },
  },

  benefits: {
    eyebrow: "Cum lucrăm",
    title: "Pași clari înainte și în timpul intervenției",
    items: [
      {
        title: "Programare directă",
        description:
          "Solicitarea poate fi transmisă prin telefon sau WhatsApp folosind datele fictive ale demonstrației.",
      },
      {
        title: "Verificare înainte de lucrare",
        description:
          "Necesitatea intervenției este evaluată înainte de începerea operațiunilor.",
      },
      {
        title: "Lucrări aprobate",
        description:
          "Operațiunile suplimentare se efectuează numai după comunicarea și aprobarea lor.",
      },
      {
        title: "Explicații clare",
        description:
          "Constatările și pașii propuși sunt prezentați într-un limbaj ușor de urmărit.",
      },
    ],
  },

  gallery: {
    eyebrow: "Galerie reprezentativă",
    title: "Un atelier pregătit pentru verificări și intervenții uzuale",
    items: [
      {
        src: "/images/gallery/gallery-01.jpg",
        alt: "Atelier auto modern cu lifturi hidraulice",
        label: "Atelier",
      },
      {
        src: "/images/gallery/gallery-02.jpg",
        alt: "Echipamente și unelte organizate în atelier",
        label: "Organizare",
      },
      {
        src: "/images/gallery/gallery-03.jpg",
        alt: "Diagnoză computerizată pentru motor",
        label: "Diagnoză",
      },
      {
        src: "/images/gallery/gallery-04.jpg",
        alt: "Verificare sistem de suspensie",
        label: "Mecanică",
      },
      {
        src: "/images/gallery/gallery-05.jpg",
        alt: "Inspecție sistem de frânare",
        label: "Siguranță",
      },
      {
        src: "/images/gallery/gallery-06.jpg",
        alt: "Mecanic profesionist efectuând verificări",
        label: "Expertiză",
      },
    ],
  },

  contactSection: {
    eyebrow: "Programări",
    title: "Pregătește-ți mașina pentru drum",
    body:
      "Pentru această demonstrație, solicitările sunt direcționate către date fictive. Într-un proiect real, programarea se confirmă telefonic în funcție de disponibilitatea atelierului.",
    phoneLabel: "Telefon și WhatsApp",
    emailLabel: "Email",
    addressLabel: "Locație",
  },

  footer: {
    summary:
      "Meridian Auto Service este un concept fictiv creat exclusiv pentru demonstrarea template-ului Static Site Core.",
    copyright:
      "© 2026 Meridian Auto Demo. Proiect demonstrativ. Toate drepturile rezervate.",
  },
};
