import { Check } from "lucide-react";
import type { SiteConfig } from "@/config/site.config";
import { SectionHeading, SectionShell } from "./primitives";

export function Benefits({ config }: { config: SiteConfig }) {
  return (
    <SectionShell id="benefits" tone="dark">
      <SectionHeading eyebrow={config.benefits.eyebrow} title={config.benefits.title} />
      <div className="benefit-list">
        {config.benefits.items.map((item, index) => (
          <article key={item.title}>
            <span className="benefit-index">0{index + 1}</span>
            <div><h3>{item.title}</h3><p>{item.description}</p></div>
            <Check aria-hidden="true" />
          </article>
        ))}
      </div>
    </SectionShell>
  );
}
