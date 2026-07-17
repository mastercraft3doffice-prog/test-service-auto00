import type { DeepPartial, SiteConfig } from "@/config/site.types";
import { DEFAULT_CONVERSION_ORDER } from "@/config/site.defaults";
import { neutralLinks } from "./common";

/**
 * Medical Clinic Niche Preset
 * 
 * This preset defines reusable configuration for medical clinics and healthcare providers.
 * It does NOT contain client-specific data (clinic name, doctors, contact, etc.).
 * 
 * Client-specific data is provided via site.client.ts and will override these values.
 * 
 * Niche-specific elements:
 * - Layout: conversion (patient acquisition and appointment booking)
 * - Theme: light-professional (trust, clarity, medical credibility)
 * - Section order: optimized for patient journey
 * - Disabled sections: testimonials (HIPAA compliance), gallery
 * - Service variant: list (detailed service descriptions)
 * - Navigation: focused on services and patient contact
 */
export const medicalPreset: DeepPartial<SiteConfig> = {
  preset: "medical",
  layout: "conversion",
  theme: "light-professional",
  serviceVariant: "list",
  
  // Niche-specific section order
  layoutOrder: DEFAULT_CONVERSION_ORDER,
  
  // Disable sections not appropriate for medical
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
  
  // Generic links for medical (client will override with real CTAs)
  links: neutralLinks,
  
  // Generic navigation (client will customize)
  navigation: [
    { section: "services", label: "Services" },
    { section: "about", label: "About" },
    { section: "benefits", label: "Why Us" },
    { section: "faq", label: "FAQ" },
    { section: "contact", label: "Contact" },
  ],
  
  // Generic hero structure for medical (client provides real content)
  hero: {
    eyebrow: "Healthcare Excellence",
    title: "Your Health",
    accent: "Our Priority",
    body: "Professional medical services with patient-centered care.",
    primaryCta: "Schedule Appointment",
    secondaryCta: "Learn More",
    media: {
      alt: "Medical clinic",
      label: "Hero image",
    },
    proof: [],
  },
  
  // Generic services structure (client provides real services)
  services: {
    eyebrow: "Our Services",
    title: "Medical Services",
    intro: "Comprehensive healthcare services for your well-being.",
    items: [
      {
        title: "General Consultation",
        description: "Professional medical consultation and diagnosis.",
        eyebrow: "01 / Care",
        icon: "medical",
      },
      {
        title: "Preventive Care",
        description: "Health screening and preventive medicine.",
        eyebrow: "02 / Prevention",
        icon: "activity",
      },
      {
        title: "Treatment",
        description: "Evidence-based medical treatment plans.",
        eyebrow: "03 / Healing",
        icon: "sparkles",
      },
    ],
  },
  
  // Generic about structure (client provides real story)
  about: {
    eyebrow: "About Our Clinic",
    title: "Professional Healthcare",
    body: "This section is reserved for the practice description approved by the client.",
    facts: [],
    media: {
      alt: "Medical team",
      label: "About image",
    },
  },
  
  // Generic benefits (client customizes)
  benefits: {
    eyebrow: "Why Choose Us",
    title: "Excellence in Healthcare",
    items: [
      {
        title: "Medical Services",
        description: "The client defines the approved medical service categories.",
      },
      {
        title: "Practice Information",
        description: "Team and facility details are displayed only after client confirmation.",
      },
      {
        title: "Appointment Information",
        description: "Scheduling options are configured from verified client data.",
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
    eyebrow: "Ready to Take Care of Your Health?",
    title: "Schedule Your Appointment",
    body: "Contact us today to book your medical consultation.",
    buttonLabel: "Book Now",
  },
  
  // Generic contact section (client provides real contact info)
  contactSection: {
    eyebrow: "Get in Touch",
    title: "Contact Our Clinic",
    body: "Reach out to schedule your appointment or ask any questions.",
    phoneLabel: "Phone",
    emailLabel: "Email",
    addressLabel: "Location",
  },
  
  // Generic footer (client customizes)
    footer: {
    summary: "Medical practice information and contact details.",
    copyright: "Toate drepturile rezervate.",
  },
};
