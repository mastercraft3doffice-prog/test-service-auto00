import type { DeepPartial, PresetId, SiteConfig } from "./site.types";

/** Presetul de nișă folosit de acest proiect. */
export const sitePresetId: PresetId = "auto-service";

/**
 * Singurul fișier editat pentru un client nou.
 * Adaugă aici numai valorile confirmate care diferă de presetul selectat.
 * Nu repeta valori moștenite și nu introduce statistici, testimoniale sau
 * certificări neverificate.
 *
 * Imaginile aprobate se salvează local în `client/public/images/` și se
 * referențiază prin căi publice, de exemplu:
 * - `/images/brand/logo.svg`
 * - `/images/hero/hero-main.webp`
 * - `/images/about/about-main.webp`
 * - `/images/gallery/gallery-01.webp`
 */
export const siteClientConfig: DeepPartial<SiteConfig> = {};
