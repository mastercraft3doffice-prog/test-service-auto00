import { Footer, Header, Hero } from "@/components/site";
import type { SiteConfig } from "@/config/site.config";
import { SectionRenderer } from "./SectionRenderer";

export function ConversionLayout({ config }: { config: SiteConfig }) {
  return (
    <div className="site-root layout--conversion">
      <Header config={config} />
      {config.sections.hero ? <Hero config={config} variant="conversion" /> : null}
      <main><SectionRenderer config={config} /></main>
      <Footer config={config} />
    </div>
  );
}
