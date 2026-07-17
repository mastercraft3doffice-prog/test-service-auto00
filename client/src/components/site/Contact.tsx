import { ArrowUpRight, Clock3, Mail, MapPin, Phone } from "lucide-react";
import type { SiteConfig } from "@/config/site.config";
import { SectionShell } from "./primitives";

export function Contact({ config }: { config: SiteConfig }) {
  const address = [config.contact.address, config.contact.city].filter(Boolean).join(", ");
  const phoneDisplay = config.contact.phoneDisplay || config.contact.phone;

  return (
    <SectionShell id="contact" tone="surface">
      <div className="contact-layout">
        <div className="contact-copy">
          <h2>{config.contactSection.title}</h2>
          <p>{config.contactSection.body}</p>
        </div>
        <address className="contact-cards">
          {config.contact.phone ? (
            <a href={`tel:${config.contact.phone}`}>
              <Phone aria-hidden="true" />
              <span>
                <small>{config.contactSection.phoneLabel}</small>
                {phoneDisplay}
              </span>
              <ArrowUpRight aria-hidden="true" />
            </a>
          ) : null}
          {config.contact.email ? (
            <a href={`mailto:${config.contact.email}`}>
              <Mail aria-hidden="true" />
              <span>
                <small>{config.contactSection.emailLabel}</small>
                {config.contact.email}
              </span>
              <ArrowUpRight aria-hidden="true" />
            </a>
          ) : null}
          {address ? (
            <a href={config.contact.googleMapsUrl || "#"} target="_blank" rel="noopener noreferrer">
              <MapPin aria-hidden="true" />
              <span>
                <small>{config.contactSection.addressLabel}</small>
                {address}
              </span>
              <ArrowUpRight aria-hidden="true" />
            </a>
          ) : null}
          {config.contact.availability ? (
            <a href={config.contact.availabilityUrl || "#"} target={config.contact.availabilityUrl ? "_blank" : undefined} rel={config.contact.availabilityUrl ? "noopener noreferrer" : undefined}>
              <Clock3 aria-hidden="true" />
              <span>
                <small>Program</small>
                {config.contact.availability}
              </span>
              <ArrowUpRight aria-hidden="true" />
            </a>
          ) : null}
        </address>
      </div>
    </SectionShell>
  );
}
