import type { SiteConfig } from "@/config/site.config";
import { MediaFrame, SectionShell } from "./primitives";

export function About({ config }: { config: SiteConfig }) {
  return (
    <SectionShell id="about">
      <div className="about-grid">
        <MediaFrame media={config.about.media} />
        <div className="about-copy">
          <h2>{config.about.title}</h2>
          <p className="section-intro">{config.about.body}</p>
          <dl className="fact-grid">
            {config.about.facts.map((fact) => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}
          </dl>
        </div>
      </div>
    </SectionShell>
  );
}
