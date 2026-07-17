import { THEME_IDS } from "./design-tokens";
import { PRESET_IDS, type DeepPartial, type SiteConfig } from "./site.types";

const LAYOUT_IDS = ["conversion", "experience"] as const;
const SERVICE_VARIANTS = ["grid", "list"] as const;

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/**
 * Combină recursiv două valori de configurare.
 *
 * Reguli:
 * - obiectele simple sunt combinate recursiv;
 * - array-urile sunt înlocuite integral, nu concatenate;
 * - `undefined` este ignorat;
 * - `false`, `[]` și șirurile ne-goale sunt override-uri valide;
 * - `null` este respins, deoarece `SiteConfig` nu îl permite.
 */
export function deepMerge(base: unknown, override: unknown): unknown {
  if (override === undefined) return base;

  if (override === null) {
    throw new Error("Configurație invalidă: valoarea null nu este permisă.");
  }

  if (Array.isArray(override)) return [...override];

  if (!isPlainObject(override)) return override;

  const result: Record<string, unknown> = isPlainObject(base) ? { ...base } : {};

  for (const [key, overrideValue] of Object.entries(override)) {
    if (overrideValue === undefined) continue;
    result[key] = deepMerge(result[key], overrideValue);
  }

  return result;
}

function readPath(value: unknown, path: readonly string[]): unknown {
  return path.reduce<unknown>((current, segment) => {
    return isPlainObject(current) ? current[segment] : undefined;
  }, value);
}

function assertNonEmptyString(config: unknown, path: readonly string[]): void {
  const value = readPath(config, path);
  if (typeof value !== "string" || value.trim().length === 0) {
    throw new Error(
      `Configurație invalidă: câmpul obligatoriu "${path.join(".")}" lipsește sau este gol.`,
    );
  }
}

function assertAllowedValue(
  config: unknown,
  path: readonly string[],
  allowed: readonly string[],
): void {
  const value = readPath(config, path);
  if (typeof value !== "string" || !allowed.includes(value)) {
    throw new Error(
      `Configurație invalidă: "${path.join(".")}" trebuie să fie una dintre valorile: ${allowed.join(", ")}.`,
    );
  }
}

/** Validează configurația rezultată după aplicarea tuturor celor trei straturi. */
export function validateSiteConfig(config: unknown): asserts config is SiteConfig {
  if (!isPlainObject(config)) {
    throw new Error("Configurație invalidă: rezultatul final trebuie să fie un obiect.");
  }

  assertAllowedValue(config, ["preset"], PRESET_IDS);
  assertAllowedValue(config, ["layout"], LAYOUT_IDS);
  assertAllowedValue(config, ["theme"], THEME_IDS);
  assertAllowedValue(config, ["serviceVariant"], SERVICE_VARIANTS);

  const requiredStrings = [
    ["company", "name"],
    ["company", "tagline"],
    ["seo", "title"],
    ["seo", "description"],
    ["seo", "canonicalUrl"],
    ["seo", "locale"],
    ["hero", "title"],
    ["hero", "body"],
    ["hero", "primaryCta"],
    ["footer", "summary"],
    ["footer", "copyright"],
  ] as const;

  for (const path of requiredStrings) assertNonEmptyString(config, path);

  const requiredArrays = [
    ["layoutOrder"],
    ["navigation"],
    ["services", "items"],
    ["benefits", "items"],
    ["gallery", "items"],
    ["testimonials", "items"],
    ["faq", "items"],
    ["links", "social"],
    ["links", "legal"],
    ["hero", "proof"],
  ] as const;

  for (const path of requiredArrays) {
    if (!Array.isArray(readPath(config, path))) {
      throw new Error(
        `Configurație invalidă: "${path.join(".")}" trebuie să fie un array.`,
      );
    }
  }

  if (!isPlainObject(config.sections)) {
    throw new Error('Configurație invalidă: obiectul obligatoriu "sections" lipsește.');
  }
}

/** Aplică ordinea defaults → preset de nișă → configurație client. */
export function mergeConfigs(
  defaults: DeepPartial<SiteConfig>,
  preset: DeepPartial<SiteConfig>,
  client: DeepPartial<SiteConfig>,
): SiteConfig {
  const merged = deepMerge(deepMerge(defaults, preset), client);
  validateSiteConfig(merged);
  return merged;
}
