import { Plus } from "lucide-react";
import type { SiteConfig } from "@/config/site.config";
import { SectionHeading, SectionShell } from "./primitives";

export function FAQ({ config }: { config: SiteConfig }) {
  return (
    <SectionShell id="faq">
      <div className="faq-layout">
        <SectionHeading eyebrow={config.faq.eyebrow} title={config.faq.title} />
        <div className="faq-list">
          {config.faq.items.map((item) => (
            <details key={item.question}>
              <summary>{item.question}<Plus aria-hidden="true" /></summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
