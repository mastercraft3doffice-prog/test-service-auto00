import fs from "node:fs";

const source = fs.readFileSync(new URL("../client/src/config/design-tokens.ts", import.meta.url), "utf8");
const themeIds = ["light-professional", "dark-industrial", "warm-hospitality"];

function parseTheme(id) {
  const marker = `  "${id}": {`;
  const start = source.indexOf(marker);
  if (start < 0) throw new Error(`Tema ${id} nu a fost găsită.`);
  const end = source.indexOf("\n  },", start);
  const block = source.slice(start, end);
  return Object.fromEntries(
    [...block.matchAll(/\n\s+([a-zA-Z]+):\s+"(#[0-9a-fA-F]{6})"/g)].map((match) => [match[1], match[2]]),
  );
}

function channel(value) {
  const normalized = value / 255;
  return normalized <= 0.04045 ? normalized / 12.92 : ((normalized + 0.055) / 1.055) ** 2.4;
}

function luminance(hex) {
  const channels = hex.slice(1).match(/.{2}/g).map((part) => channel(Number.parseInt(part, 16)));
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

function contrast(foreground, background) {
  const lighter = Math.max(luminance(foreground), luminance(background));
  const darker = Math.min(luminance(foreground), luminance(background));
  return (lighter + 0.05) / (darker + 0.05);
}

function composite(foreground, background, opacity) {
  const fg = foreground.slice(1).match(/.{2}/g).map((part) => Number.parseInt(part, 16));
  const bg = background.slice(1).match(/.{2}/g).map((part) => Number.parseInt(part, 16));
  const mixed = fg.map((value, index) => Math.round(value * opacity + bg[index] * (1 - opacity)));
  return `#${mixed.map((value) => value.toString(16).padStart(2, "0")).join("")}`;
}

const checks = [
  ["text primary / background", "textPrimary", "background", 4.5],
  ["text primary / surface", "textPrimary", "surface", 4.5],
  ["text secondary / background", "textSecondary", "background", 4.5],
  ["text secondary / surface", "textSecondary", "surface", 4.5],
  ["primary text / primary", "primaryText", "primary", 4.5],
  ["primary text / button hover", "primaryText", "buttonHover", 4.5],
  ["secondary text / secondary", "secondaryText", "secondary", 4.5],
  ["accent text / accent", "accentText", "accent", 4.5],
  ["text on dark / secondary", "textOnDark", "secondary", 4.5],
  ["primary as text / background", "primary", "background", 4.5],
  ["primary as text / surface", "primary", "surface", 4.5],
  ["accent as text / secondary", "accent", "secondary", 4.5],
  ["danger text / danger", "dangerText", "danger", 4.5],
  ["focus / background", "focus", "background", 3],
  ["focus / surface", "focus", "surface", 3],
];

let failures = 0;
for (const id of themeIds) {
  const theme = parseTheme(id);
  console.log(`\n${id}`);
  for (const [label, foregroundKey, backgroundKey, minimum] of checks) {
    const ratio = contrast(theme[foregroundKey], theme[backgroundKey]);
    const passes = ratio >= minimum;
    if (!passes) failures += 1;
    console.log(`${passes ? "PASS" : "FAIL"} ${ratio.toFixed(2)}:1 (min ${minimum}:1) — ${label}`);
  }

  const mutedOnDark = composite(theme.textOnDark, theme.secondary, 0.62);
  const mutedRatio = contrast(mutedOnDark, theme.secondary);
  const mutedPasses = mutedRatio >= 4.5;
  if (!mutedPasses) failures += 1;
  console.log(`${mutedPasses ? "PASS" : "FAIL"} ${mutedRatio.toFixed(2)}:1 (min 4.5:1) — text on dark la opacitate 62% / secondary`);
}

if (failures > 0) {
  console.error(`\nAudit eșuat: ${failures} combinații sub prag.`);
  process.exit(1);
}

console.log("\nAudit reușit: toate combinațiile de text și focus verificate respectă pragurile WCAG AA definite.");
