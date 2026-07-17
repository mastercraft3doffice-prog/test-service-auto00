import type { SiteConfig } from "@/config/site.config";
import { MediaFrame, SectionHeading, SectionShell } from "./primitives";

export function Gallery({ config }: { config: SiteConfig }) {
  return (
    <SectionShell id="gallery">
      <SectionHeading eyebrow={config.gallery.eyebrow} title={config.gallery.title} />
      <div className="gallery-grid">
        {config.gallery.items.map((item) => <MediaFrame key={item.label} media={item} />)}
      </div>
    </SectionShell>
  );
}
