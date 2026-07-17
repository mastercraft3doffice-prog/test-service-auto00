import type { DeepPartial, SiteConfig } from "@/config/site.types";
import { DEFAULT_EXPERIENCE_ORDER } from "@/config/site.defaults";
import { neutralLinks } from "./common";

/**
 * Restaurant Niche Preset
 * 
 * This preset defines reusable configuration for restaurants, cafes, and food establishments.
 * It does NOT contain client-specific data (restaurant name, menu, contact, etc.).
 * 
 * Client-specific data is provided via site.client.ts and will override these values.
 * 
 * Niche-specific elements:
 * - Layout: experience (storytelling and menu showcase)
 * - Theme: warm-hospitality (appetite appeal, comfort, welcome)
 * - Section order: optimized for menu presentation and reservations
 * - Disabled sections: testimonials, CTA (not needed for F&B)
 * - Service variant: list (menu categories with descriptions)
 * - Navigation: focused on menu, gallery, and reservations
 */
export const restaurantPreset: DeepPartial<SiteConfig> = {
  preset: "restaurant",
  layout: "experience",
  theme: "warm-hospitality",
  serviceVariant: "list",
  
  // Niche-specific section order (experience layout)
  layoutOrder: DEFAULT_EXPERIENCE_ORDER,
  
  // Disable sections not relevant to restaurant
  sections: {
    hero: true,
    services: true,
    about: true,
    benefits: true,
    gallery: true,
    testimonials: false,
    faq: true,
    cta: false,
    contact: true,
  },
  
  // Generic links for restaurant (client will override with real CTAs)
  links: neutralLinks,
  
  // Generic navigation (client will customize)
  navigation: [
    { section: "about", label: "About" },
    { section: "services", label: "Menu" },
    { section: "gallery", label: "Gallery" },
    { section: "benefits", label: "Ambiance" },
    { section: "faq", label: "FAQ" },
    { section: "contact", label: "Reserve" },
  ],
  
  // Generic hero structure for restaurant (client provides real content)
  hero: {
    eyebrow: "Culinary Excellence",
    title: "Experience",
    accent: "Authentic Flavors",
    body: "Delicious cuisine and warm hospitality in a welcoming atmosphere.",
    primaryCta: "Make a Reservation",
    secondaryCta: "View Menu",
    media: {
      alt: "Restaurant ambiance",
      label: "Hero image",
    },
    proof: [],
  },
  
  // Generic services structure (client provides real menu categories)
  services: {
    eyebrow: "Our Menu",
    title: "Culinary Offerings",
    intro: "Carefully crafted dishes made with quality ingredients.",
    items: [
      {
        title: "Appetizers",
        description: "Delicious starters to begin your meal.",
        eyebrow: "01 / Start",
        icon: "utensils",
      },
      {
        title: "Main Courses",
        description: "Signature dishes featuring quality ingredients.",
        eyebrow: "02 / Main",
        icon: "utensils",
      },
      {
        title: "Desserts",
        description: "Sweet treats to finish your dining experience.",
        eyebrow: "03 / Sweet",
        icon: "sparkles",
      },
    ],
  },
  
  // Generic about structure (client provides real story)
  about: {
    eyebrow: "Our Story",
    title: "Culinary Passion",
    body: "We are dedicated to providing exceptional dining experiences with quality cuisine and warm hospitality.",
    facts: [],
    media: {
      alt: "Restaurant interior",
      label: "About image",
    },
  },
  
  // Generic benefits (client customizes)
  benefits: {
    eyebrow: "Why Dine With Us",
    title: "Dining Excellence",
    items: [
      {
        title: "Quality Cuisine",
        description: "Carefully prepared dishes with quality ingredients.",
      },
      {
        title: "Warm Atmosphere",
        description: "Welcoming and comfortable dining environment.",
      },
      {
        title: "Servire",
        description: "Descrie aici experiența de servire confirmată de client.",
      },
      {
        title: "Localizare",
        description: "Completează numai cu detaliile de acces confirmate de client.",
      },
    ],
  },
  
  // Generic gallery structure (client provides real images)
  gallery: {
    eyebrow: "Our Space",
    title: "Gallery",
    items: [
      { alt: "Dining area", label: "Dining Area" },
      { alt: "Dish presentation", label: "Cuisine" },
      { alt: "Restaurant ambiance", label: "Ambiance" },
    ],
  },
  
  // Generic FAQ structure (client provides real FAQs)
  faq: {
    eyebrow: "Common Questions",
    title: "Frequently Asked Questions",
    items: [
      {
        question: "Do you accept reservations?",
        answer: "Completează răspunsul cu politica de rezervare confirmată de client.",
      },
      {
        question: "Do you have vegetarian options?",
        answer: "Completează răspunsul pe baza meniului actual furnizat de client.",
      },
      {
        question: "What are your hours?",
        answer: "Completează răspunsul cu programul actual confirmat de client.",
      },
    ],
  },
  
  // Generic contact section (client provides real contact info)
  contactSection: {
    eyebrow: "Get in Touch",
    title: "Make a Reservation",
    body: "Contact us to reserve your table or ask any questions.",
    phoneLabel: "Phone",
    emailLabel: "Email",
    addressLabel: "Location",
  },
  
  // Generic footer (client customizes)
  footer: {
    summary: "Restaurant offering quality cuisine and warm hospitality.",
    copyright: "Toate drepturile rezervate.",
  },
};
