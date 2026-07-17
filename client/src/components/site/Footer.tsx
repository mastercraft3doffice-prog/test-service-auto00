import { ExternalLink, MapPin, Star } from "lucide-react";
import type { SiteConfig } from "@/config/site.config";

export function Footer({ config }: { config: SiteConfig }) {
  const copyrightOwner = config.company.legalName || config.company.name;

  return (
    <footer className="site-footer">
      <div className="site-container footer-grid">
        <div>
          <h2>{config.company.name}</h2>
          <p>{config.footer.summary}</p>
        </div>
        {config.links.social.length ? (
          <nav aria-label="Legături sociale">
            {config.links.social.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noreferrer" : undefined}
              >
                {link.label.toLowerCase().includes("maps") ? (
                  <MapPin className="footer-icon" size={18} />
                ) : link.label.toLowerCase().includes("booking") ? (
                  <Star className="footer-icon" size={18} />
                ) : (
                  <ExternalLink className="footer-icon" size={18} />
                )}
                {link.label}
              </a>
            ))}
          </nav>
        ) : null}
        <div className="footer-meta">
          {config.links.legal.map((link) => (
            <a key={link.label} href={link.href}>
              {link.label}
            </a>
          ))}
          <span>
            © {new Date().getFullYear()} {copyrightOwner}. {config.footer.copyright}
          </span>
        </div>
      </div>
    </footer>
  );
}
