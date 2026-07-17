import { siteClientConfig, sitePresetId } from "./site.client";
import { DEFAULT_SITE_CONFIG } from "./site.defaults";
import { mergeConfigs } from "./site.merge";
import type { PresetId } from "./site.types";
import { sitePresets } from "../presets";

function getPreset(presetId: PresetId) {
  const preset = sitePresets[presetId];
  if (!preset) {
    throw new Error(`Preset inexistent: "${presetId}".`);
  }
  return preset;
}

export const siteConfig = mergeConfigs(
  DEFAULT_SITE_CONFIG,
  getPreset(sitePresetId),
  siteClientConfig,
);

export { sitePresets };
export type {
  DeepPartial,
  FaqItemConfig,
  LayoutId,
  LinkConfig,
  MediaConfig,
  PresetId,
  SectionId,
  ServiceConfig,
  SiteConfig,
  TestimonialConfig,
} from "./site.types";
export type { SemanticColorTokens, ThemeId } from "./design-tokens";
