import type { CSSProperties, PropsWithChildren } from "react";
import { Activity, BedDouble, Cross, Sparkles, UtensilsCrossed, Wrench } from "lucide-react";
import type { MediaConfig, ServiceConfig } from "@/config/site.config";
import { resolveColorTheme, type ThemeId } from "@/config/design-tokens";

export function SectionShell({
  id,
  tone = "default",
  children,
}: PropsWithChildren<{ id: string; tone?: "default" | "surface" | "dark" }>) {
  return (
    <section id={id} className={`site-section site-section--${tone}`}>
      <div className="site-container">{children}</div>
    </section>
  );
}

export function SectionHeading({ title, intro }: { eyebrow?: string; title: string; intro?: string }) {
  return (
    <header className="section-heading">
      <h2>{title}</h2>
      {intro ? <p className="section-intro">{intro}</p> : null}
    </header>
  );
}

export function MediaFrame({ media, className = "" }: { media: MediaConfig; className?: string }) {
  return (
    <figure className={`media-frame ${className}`}>
      {media.src ? <img src={media.src} alt={media.alt} loading="lazy" /> : <div className="media-placeholder" aria-label={media.alt}><span>{media.label}</span></div>}
    </figure>
  );
}

const serviceIcons: Record<ServiceConfig["icon"], typeof Wrench> = {
  tool: Wrench,
  bed: BedDouble,
  utensils: UtensilsCrossed,
  medical: Cross,
  activity: Activity,
  sparkles: Sparkles,
};

export function ServiceIcon({ name }: { name: ServiceConfig["icon"] }) {
  const Icon = serviceIcons[name];
  return <Icon aria-hidden="true" />;
}

export function themeVariables(theme: ThemeId): CSSProperties {
  const colors = resolveColorTheme(theme);

  return {
    "--token-primary": colors.primary,
    "--token-primary-text": colors.primaryText,
    "--token-secondary": colors.secondary,
    "--token-secondary-text": colors.secondaryText,
    "--token-accent": colors.accent,
    "--token-accent-text": colors.accentText,
    "--token-background": colors.background,
    "--token-surface": colors.surface,
    "--token-text-primary": colors.textPrimary,
    "--token-text-secondary": colors.textSecondary,
    "--token-text-on-dark": colors.textOnDark,
    "--token-border": colors.border,
    "--token-button-hover": colors.buttonHover,
    "--token-muted-background": colors.mutedBackground,
    "--token-focus": colors.focus,
    "--token-danger": colors.danger,
    "--token-danger-text": colors.dangerText,
  } as CSSProperties;
}
