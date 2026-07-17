import { Quote } from "lucide-react";
import type { SiteConfig } from "@/config/site.config";
import { SectionHeading, SectionShell } from "./primitives";

export function Testimonials({ config }: { config: SiteConfig }) {
  if (config.testimonials.items.length === 0) return null;
  return (
    <SectionShell id="testimonials" tone="surface">
      <SectionHeading eyebrow={config.testimonials.eyebrow} title={config.testimonials.title} intro={config.testimonials.disclosure} />
      <div className="testimonial-grid">
        {config.testimonials.items.map((item) => (
          <figure className="testimonial-card" key={`${item.author}-${item.quote}`}>
            <Quote aria-hidden="true" />
            <blockquote>{item.quote}</blockquote>
            <figcaption><strong>{item.author}</strong>{item.context ? <span>{item.context}</span> : null}</figcaption>
          </figure>
        ))}
      </div>
    </SectionShell>
  );
}
