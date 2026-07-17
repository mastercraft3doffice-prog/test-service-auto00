import { siteConfig } from "@/config/site.config";
import { SiteTemplate } from "@/layouts/SiteTemplate";

export default function Home() {
  return <SiteTemplate config={siteConfig} />;
}
