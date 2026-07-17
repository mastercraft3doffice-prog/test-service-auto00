import { ArrowUpRight } from "lucide-react";
import type { SiteConfig } from "@/config/site.config";
import { SectionShell } from "./primitives";

export function CTA({ config }: { config: SiteConfig }) {
  return (
    <SectionShell id="cta" tone="dark">
      <div className="cta-panel">
        <div><h2>{config.cta.title}</h2><p>{config.cta.body}</p></div>
        <a className="button button--light" href={config.links.primary.href}>{config.cta.buttonLabel}<ArrowUpRight aria-hidden="true" /></a>
      </div>
    </SectionShell>
  );
}
