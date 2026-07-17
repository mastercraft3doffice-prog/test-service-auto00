import type { DeepPartial, SiteConfig } from "@/config/site.types";
import { DEFAULT_CONVERSION_ORDER } from "@/config/site.defaults";
import { neutralLinks } from "./common";

/**
 * Auto-Service Niche Preset
 * 
 * This preset defines reusable configuration for automotive workshops and services.
 * It does NOT contain client-specific data (company name, contact, etc.).
 * 
 * Client-specific data is provided via site.client.ts and will override these values.
 * 
 * Niche-specific elements:
 * - Layout: conversion (lead generation for diagnostics/repairs)
 * - Theme: dark-industrial (professional, technical appearance)
 * - Section order: optimized for service booking
 * - Disabled sections: testimonials, gallery (typically not relevant)
 * - Service variant: grid (displays service types clearly)
 * - Navigation: focused on services and contact
 */
export const autoServicePreset: DeepPartial<SiteConfig> = {
  preset: "auto-service",
  layout: "conversion",
  theme: "dark-industrial",
  serviceVariant: "grid",
  
  // Niche-specific section order
  layoutOrder: DEFAULT_CONVERSION_ORDER,
  
  // Disable sections not relevant to auto service
  sections: {
    hero: true,
    services: true,
    about: true,
    benefits: true,
    gallery: false,
    testimonials: false,
    faq: true,
    cta: true,
    contact: true,
  },
  
  // Generic links for auto service (client will override with real CTAs)
  links: neutralLinks,
  
  // Generic navigation (client will customize)
  navigation: [
    { section: "services", label: "Services" },
    { section: "about", label: "About" },
    { section: "benefits", label: "Why Us" },
    { section: "faq", label: "FAQ" },
    { section: "contact", label: "Contact" },
  ],
  
  // Generic hero structure for auto service (client provides real content)
  hero: {
    eyebrow: "Professional Service",
    title: "Keep your vehicle",
    accent: "in top condition",
    body: "Expert diagnostics, maintenance, and repair services.",
    primaryCta: "Schedule Service",
    secondaryCta: "Learn More",
    media: {
      alt: "Service workshop",
      label: "Hero image",
    },
    proof: [], // Only add proof items with values confirmed by the client
  },
  
  // Generic services structure (client provides real services)
  services: {
    eyebrow: "Our Services",
    title: "What We Offer",
    intro: "Professional automotive services for all vehicle types.",
    items: [
      {
        title: "Diagnostics",
        description: "Advanced computer diagnostics for accurate problem identification.",
        eyebrow: "01 / Precision",
        icon: "tool",
      },
      {
        title: "Maintenance",
        description: "Routine maintenance to keep your vehicle running smoothly.",
        eyebrow: "02 / Care",
        icon: "activity",
      },
      {
        title: "Repairs",
        description: "Professional mechanical repairs with quality parts.",
        eyebrow: "03 / Reliability",
        icon: "sparkles",
      },
    ],
  },
  
  // Generic about structure (client provides real story)
  about: {
    eyebrow: "About Us",
    title: "Professional Automotive Service",
    body: "This section is reserved for the workshop description approved by the client.",
    facts: [],
    media: {
      alt: "Service team",
      label: "About image",
    },
  },
  
  // Generic benefits (client customizes)
  benefits: {
    eyebrow: "Why Choose Us",
    title: "Professional Excellence",
    items: [
      {
        title: "Diagnostic Services",
        description: "Vehicle evaluation and fault identification options.",
      },
      {
        title: "Maintenance Services",
        description: "Routine service options based on vehicle requirements.",
      },
      {
        title: "Repair Services",
        description: "Mechanical repair options based on the assessed work.",
      },
    ],
  },
  
  // Generic FAQ structure (client provides real FAQs)
  faq: {
    eyebrow: "Common Questions",
    title: "Frequently Asked Questions",
    items: [],
  },
  
  // Generic CTA structure (client customizes)
  cta: {
    eyebrow: "Ready to Service Your Vehicle?",
    title: "Schedule an Appointment",
    body: "Contact us today to book your service.",
    buttonLabel: "Book Now",
  },
  
  // Generic contact section (client provides real contact info)
  contactSection: {
    eyebrow: "Get in Touch",
    title: "Contact Us",
    body: "Reach out to schedule your service or ask any questions.",
    phoneLabel: "Phone",
    emailLabel: "Email",
    addressLabel: "Location",
  },
  
  // Generic footer (client customizes)
  footer: {
    summary: "Professional automotive service and repair.",
    copyright: "Toate drepturile rezervate.",
  },
};
