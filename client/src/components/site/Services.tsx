import type { SiteConfig } from "@/config/site.config";
import { MediaFrame, SectionHeading, SectionShell, ServiceIcon } from "./primitives";

export function Services({ config }: { config: SiteConfig }) {
  return (
    <SectionShell id="services" tone="surface">
      <SectionHeading eyebrow={config.services.eyebrow} title={config.services.title} intro={config.services.intro} />
      <div className="service-grid">
        {config.services.items.map((service) => (
          <article className="service-card" key={service.title}>
            {service.media && <MediaFrame media={service.media} />}
            <div className="service-card__content">
              <div className="service-card__top">
                <ServiceIcon name={service.icon} />
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          </article>
        ))}
      </div>
    </SectionShell>
  );
}
