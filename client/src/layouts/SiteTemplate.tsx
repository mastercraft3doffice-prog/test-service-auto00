import { useEffect } from "react";
import type { SiteConfig } from "@/config/site.config";
import { themeVariables } from "@/components/site/primitives";
import { ConversionLayout } from "./ConversionLayout";
import { ExperienceLayout } from "./ExperienceLayout";

function upsertMeta(selector: string, attributes: Record<string, string>) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement("meta");
    document.head.appendChild(element);
  }
  Object.entries(attributes).forEach(([key, value]) => element?.setAttribute(key, value));
}

export function SiteTemplate({ config }: { config: SiteConfig }) {
  useEffect(() => {
    document.title = config.seo.title;
    document.documentElement.lang = config.seo.locale.split("_")[0].toLowerCase();
    upsertMeta('meta[name="description"]', { name: "description", content: config.seo.description });
    upsertMeta('meta[property="og:title"]', { property: "og:title", content: config.seo.title });
    upsertMeta('meta[property="og:description"]', { property: "og:description", content: config.seo.description });
    upsertMeta('meta[property="og:type"]', { property: "og:type", content: "website" });
    upsertMeta('meta[property="og:url"]', { property: "og:url", content: config.seo.canonicalUrl });

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = config.seo.canonicalUrl;
  }, [config]);

  return (
    <div style={themeVariables(config.theme)} data-theme={config.theme}>
      {config.layout === "experience" ? <ExperienceLayout config={config} /> : <ConversionLayout config={config} />}
    </div>
  );
}
