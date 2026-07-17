import { useEffect, useRef } from "react";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import type { SiteConfig } from "@/config/site.config";
import { MediaFrame } from "./primitives";

export function Hero({ config, variant }: { config: SiteConfig; variant: "conversion" | "experience" }) {
  const ref = useRef<HTMLDivElement>(null);
  const title = config.hero.title.trim();
  const accent = config.hero.accent.trim();
  const accentStart = accent ? title.toLocaleLowerCase().lastIndexOf(accent.toLocaleLowerCase()) : -1;

  useEffect(() => {
    const timer = setTimeout(() => {
      if (ref.current) ref.current.classList.add("reveal-visible");
    }, 100);
    return () => clearTimeout(timer);
  }, []);
  return (
    <section id="hero" ref={ref} className={`hero hero--${variant} reveal-section`}>
      <div className="site-container hero-grid">
        <div className="hero-copy">
          <h1>
            {accentStart >= 0 ? (
              <>
                {title.slice(0, accentStart)}
                <em>{title.slice(accentStart, accentStart + accent.length)}</em>
                {title.slice(accentStart + accent.length)}
              </>
            ) : (
              <>
                {title}
                {accent ? <> <em>{accent}</em></> : null}
              </>
            )}
          </h1>
          <p className="hero-body">{config.hero.body}</p>
          <div className="hero-actions">
            <a className="button" href={config.links.primary.href}>{config.hero.primaryCta}<ArrowRight aria-hidden="true" /></a>
            <a className="text-link" href={config.links.secondary.href}>{config.hero.secondaryCta}<ArrowDownRight aria-hidden="true" /></a>
          </div>
        </div>
        <MediaFrame media={config.hero.media} className="hero-media" />
      </div>
      <div className="site-container proof-strip">
        {config.hero.proof.map((item) => <div key={item.label}><strong>{item.value}</strong><span>{item.label}</span></div>)}
      </div>
    </section>
  );
}
