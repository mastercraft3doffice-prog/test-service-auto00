import type { DeepPartial, SiteConfig } from "@/config/site.types";
import { DEFAULT_CONVERSION_ORDER } from "@/config/site.defaults";
import { neutralLinks } from "./common";

/**
 * Fitness Studio Niche Preset
 * 
 * This preset defines reusable configuration for fitness studios and gyms.
 * It does NOT contain client-specific data (studio name, classes, contact, etc.).
 * 
 * Client-specific data is provided via site.client.ts and will override these values.
 * 
 * Niche-specific elements:
 * - Layout: conversion (membership sales and trial bookings)
 * - Theme: dark-industrial (energy, strength, professional)
 * - Section order: optimized for membership conversion
 * - Disabled sections: testimonials, gallery
 * - Service variant: grid (displays class types clearly)
 * - Navigation: focused on classes and membership
 */
export const fitnessPreset: DeepPartial<SiteConfig> = {
  preset: "fitness",
  layout: "conversion",
  theme: "dark-industrial",
  serviceVariant: "grid",
  
  // Niche-specific section order
  layoutOrder: DEFAULT_CONVERSION_ORDER,
  
  // Disable sections not relevant to fitness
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
  
  // Generic links for fitness (client will override with real CTAs)
  links: neutralLinks,
  
  // Generic navigation (client will customize)
  navigation: [
    { section: "services", label: "Classes" },
    { section: "about", label: "About" },
    { section: "benefits", label: "Benefits" },
    { section: "faq", label: "FAQ" },
    { section: "contact", label: "Contact" },
  ],
  
  // Generic hero structure for fitness (client provides real content)
  hero: {
    eyebrow: "Transform Your Body",
    title: "Achieve Your",
    accent: "Fitness Goals",
    body: "Professional fitness training and classes for all levels.",
    primaryCta: "View Training Options",
    secondaryCta: "View Classes",
    media: {
      alt: "Fitness studio",
      label: "Hero image",
    },
    proof: [], // Only add proof items with values confirmed by the client
  },
  
  // Generic services structure (client provides real classes)
  services: {
    eyebrow: "Our Classes",
    title: "Fitness Programs",
    intro: "Diverse fitness classes and training programs for every goal.",
    items: [
      {
        title: "Strength Training",
        description: "Build muscle and increase strength with guided sessions.",
        eyebrow: "01 / Power",
        icon: "activity",
      },
      {
        title: "Cardio Classes",
        description: "High-energy cardio workouts for endurance and stamina.",
        eyebrow: "02 / Energy",
        icon: "sparkles",
      },
      {
        title: "Flexibility",
        description: "Yoga and stretching classes for flexibility and wellness.",
        eyebrow: "03 / Balance",
        icon: "activity",
      },
    ],
  },
  
  // Generic about structure (client provides real story)
  about: {
    eyebrow: "About Our Studio",
    title: "Your Fitness Journey",
    body: "We are dedicated to helping our members achieve their fitness goals in a supportive and motivating environment.",
    facts: [],
    media: {
      alt: "Fitness studio",
      label: "About image",
    },
  },
  
  // Generic benefits (client customizes)
  benefits: {
    eyebrow: "Why Join Us",
    title: "Fitness Excellence",
    items: [
      {
        title: "Training Options",
        description: "Fitness activities organized by training objective.",
      },
      {
        title: "Class Formats",
        description: "Individual or group formats may be configured from client data.",
      },
      {
        title: "Fitness Levels",
        description: "The client defines the supported experience levels.",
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
    eyebrow: "Ready to Transform?",
    title: "Start Your Fitness Journey",
    body: "Contact the studio for approved class and enrollment information.",
    buttonLabel: "Join Now",
  },
  
  // Generic contact section (client provides real contact info)
  contactSection: {
    eyebrow: "Get in Touch",
    title: "Contact Our Studio",
    body: "Reach out to learn more about membership or to schedule a trial class.",
    phoneLabel: "Phone",
    emailLabel: "Email",
    addressLabel: "Location",
  },
  
  // Generic footer (client customizes)
  footer: {
    summary: "Professional fitness studio dedicated to your health and wellness.",
    copyright: "Toate drepturile rezervate.",
  },
};
