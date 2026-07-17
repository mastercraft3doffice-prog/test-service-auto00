import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import type { SiteConfig } from "@/config/site.config";

export function Header({ config }: { config: SiteConfig }) {
  const [open, setOpen] = useState(false);
  const navigation = config.navigation.filter((item) => config.sections[item.section]);

  return (
    <header className="site-header">
      <div className="site-container header-inner">
        <a className="brand" href="#hero" aria-label={`${config.company.name} home`}>
          {config.company.logoSrc ? <img src={config.company.logoSrc} alt="" /> : <span className="brand-mark">{config.company.shortName}</span>}
          <span className="brand-name">{config.company.name}</span>
        </a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navigation.map((item) => <a key={item.section} href={`#${item.section}`}>{item.label}</a>)}
        </nav>
        <a className="button button--compact desktop-cta" href={config.links.primary.href}>
          {config.links.primary.label}<ArrowUpRight aria-hidden="true" />
        </a>
        <button className="menu-toggle" type="button" aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((value) => !value)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open ? (
        <nav className="mobile-nav site-container" aria-label="Mobile navigation">
          {navigation.map((item) => <a key={item.section} href={`#${item.section}`} onClick={() => setOpen(false)}>{item.label}</a>)}
          <a className="button" href={config.links.primary.href} onClick={() => setOpen(false)}>{config.links.primary.label}</a>
        </nav>
      ) : null}
    </header>
  );
}
