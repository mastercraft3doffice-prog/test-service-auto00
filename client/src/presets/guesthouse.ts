import type { DeepPartial, SiteConfig } from "@/config/site.types";
import { DEFAULT_EXPERIENCE_ORDER } from "@/config/site.defaults";
import { neutralLinks } from "./common";

/**
 * Guesthouse Niche Preset
 * 
 * This preset defines reusable configuration for guesthouses, bed & breakfasts, and small hotels.
 * It does NOT contain client-specific data (property name, rooms, contact, etc.).
 * 
 * Client-specific data is provided via site.client.ts and will override these values.
 * 
 * Niche-specific elements:
 * - Layout: experience (storytelling and brand building)
 * - Theme: warm-hospitality (comfort, elegance, welcome)
 * - Section order: optimized for storytelling and direct booking
 * - Disabled sections: testimonials, CTA (not needed for hospitality)
 * - Service variant: list (room types with detailed descriptions)
 * - Navigation: focused on rooms, gallery, and booking
 */
export const guesthousePreset: DeepPartial<SiteConfig> = {
  preset: "guesthouse",
  layout: "experience",
  theme: "warm-hospitality",
  serviceVariant: "list",
  
  // Niche-specific section order (experience layout)
  layoutOrder: DEFAULT_EXPERIENCE_ORDER,
  
  // Disable sections not relevant to guesthouse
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
  
  // Generic links for guesthouse (client will override with real CTAs)
  links: neutralLinks,
  
  // Generic navigation (client will customize)
  navigation: [
    { section: "about", label: "About" },
    { section: "services", label: "Rooms" },
    { section: "gallery", label: "Gallery" },
    { section: "benefits", label: "Amenities" },
    { section: "faq", label: "FAQ" },
    { section: "contact", label: "Book" },
  ],
  
  // Generic hero structure for guesthouse (client provides real content)
  hero: {
    eyebrow: "Authentic Hospitality",
    title: "Welcome to Your",
    accent: "Home Away",
    body: "Comfortable accommodations and authentic local experiences.",
    primaryCta: "Book Your Stay",
    secondaryCta: "Explore Rooms",
    media: {
      alt: "Guesthouse exterior",
      label: "Hero image",
    },
    proof: [], // Only add proof items with values confirmed by the client
  },
  
  // Generic services structure (client provides real room types)
  services: {
    eyebrow: "Our Accommodations",
    title: "Room Types",
    intro: "Comfortable and well-appointed rooms for your stay.",
    items: [
      {
        title: "Single Room",
        description: "Cozy single room perfect for solo travelers.",
        eyebrow: "01 / Solo",
        icon: "bed",
      },
      {
        title: "Double Room",
        description: "Spacious double room with modern amenities.",
        eyebrow: "02 / Couples",
        icon: "bed",
      },
      {
        title: "Family Suite",
        description: "Large suite ideal for families and groups.",
        eyebrow: "03 / Family",
        icon: "bed",
      },
    ],
  },
  
  // Generic about structure (client provides real story)
  about: {
    eyebrow: "Our Story",
    title: "Authentic Hospitality",
    body: "We welcome guests to experience authentic local hospitality in a comfortable and welcoming environment.",
    facts: [],
    media: {
      alt: "Guesthouse interior",
      label: "About image",
    },
  },
  
  // Generic benefits (client customizes)
  benefits: {
    eyebrow: "Why Stay With Us",
    title: "Hospitality Excellence",
    items: [
      {
        title: "Accommodation Options",
        description: "Room and stay details are configured from approved client data.",
      },
      {
        title: "Guest Information",
        description: "Facilities and policies are displayed only after client confirmation.",
      },
      {
        title: "Local Information",
        description: "Location details may be added from verified client information.",
      },
    ],
  },
  
  // Generic gallery structure (client provides real images)
  gallery: {
    eyebrow: "Our Space",
    title: "Gallery",
    items: [
      { alt: "Room 1", label: "Room" },
      { alt: "Common area", label: "Common Area" },
      { alt: "Breakfast area", label: "Breakfast" },
    ],
  },
  
  // Generic FAQ structure (client provides real FAQs)
  faq: {
    eyebrow: "Common Questions",
    title: "Frequently Asked Questions",
    items: [],
  },
  
  // Generic contact section (client provides real contact info)
  contactSection: {
    eyebrow: "Get in Touch",
    title: "Book Your Stay",
    body: "Contact us to make a reservation or ask any questions.",
    phoneLabel: "Phone",
    emailLabel: "Email",
    addressLabel: "Location",
  },
  
  // Generic footer (client customizes)
  footer: {
    summary: "Authentic guesthouse offering comfortable accommodations and warm hospitality.",
    copyright: "Toate drepturile rezervate.",
  },
};
