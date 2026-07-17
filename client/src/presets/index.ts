import type { DeepPartial, PresetId, SiteConfig } from "@/config/site.types";
import { autoServicePreset } from "./auto-service";
import { fitnessPreset } from "./fitness";
import { guesthousePreset } from "./guesthouse";
import { medicalPreset } from "./medical";
import { restaurantPreset } from "./restaurant";

export const sitePresets = {
  "auto-service": autoServicePreset,
  guesthouse: guesthousePreset,
  restaurant: restaurantPreset,
  medical: medicalPreset,
  fitness: fitnessPreset,
} satisfies Record<PresetId, DeepPartial<SiteConfig>>;

export {
  autoServicePreset,
  fitnessPreset,
  guesthousePreset,
  medicalPreset,
  restaurantPreset,
};
