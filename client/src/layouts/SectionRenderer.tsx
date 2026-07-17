import { type ComponentType, useEffect, useRef } from "react";
import { About, Benefits, Contact, CTA, FAQ, Gallery, Services, Testimonials } from "@/components/site";
import type { SectionId, SiteConfig } from "@/config/site.config";
import { DEFAULT_CONVERSION_ORDER, DEFAULT_EXPERIENCE_ORDER } from "@/config/site.defaults";

type ConfiguredSection = Exclude<SectionId, "hero">;

const sectionRegistry: Record<ConfiguredSection, ComponentType<{ config: SiteConfig }>> = {
  services: Services,
  about: About,
  benefits: Benefits,
  gallery: Gallery,
  testimonials: Testimonials,
  faq: FAQ,
  cta: CTA,
  contact: Contact,
};

/**
 * Dynamic section renderer that respects the layoutOrder from config.
 * Falls back to layout-specific defaults if layoutOrder is not provided.
 */
export function SectionRenderer({ config }: { config: SiteConfig }) {
  // Use layoutOrder from config, or fall back to layout-specific defaults
  const defaultOrder = config.layout === "experience" ? DEFAULT_EXPERIENCE_ORDER : DEFAULT_CONVERSION_ORDER;
  const order = ((config.layoutOrder || defaultOrder) as SectionId[])
    .filter((section): section is ConfiguredSection => section !== "hero" && section in sectionRegistry);

  return order.map((section) => {
    if (!config.sections[section]) return null;
    const Component = sectionRegistry[section];
    return <AnimatedSection key={section}><Component config={config} /></AnimatedSection>;
  });
}

function AnimatedSection({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal-visible");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="reveal-section">
      {children}
    </div>
  );
}
