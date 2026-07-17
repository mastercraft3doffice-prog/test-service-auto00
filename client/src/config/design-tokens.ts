export const THEME_IDS = [
  "light-professional",
  "dark-industrial",
  "warm-hospitality",
] as const;

export type ThemeId = (typeof THEME_IDS)[number];

export type SemanticColorTokens = {
  primary: string;
  primaryText: string;
  secondary: string;
  secondaryText: string;
  accent: string;
  accentText: string;
  background: string;
  surface: string;
  textPrimary: string;
  textSecondary: string;
  textOnDark: string;
  border: string;
  buttonHover: string;
  mutedBackground: string;
  focus: string;
  danger: string;
  dangerText: string;
};

export const colorThemes = {
  "light-professional": {
    /* Clinical Confidence: Premium medical/professional aesthetic */
    primary: "#0E2A3B", /* Navy Petrol */
    primaryText: "#FAFAF8", /* Warm White */
    secondary: "#0E2A3B", /* Navy Petrol */
    secondaryText: "#FAFAF8", /* Warm White */
    accent: "#176B87", /* Clinical Blue */
    accentText: "#FAFAF8", /* Warm White */
    background: "#FAFAF8", /* Warm White */
    surface: "#FFFFFF", /* Pure White */
    textPrimary: "#1A1A1A", /* Text Primary */
    textSecondary: "#666666", /* Text Secondary */
    textOnDark: "#FAFAF8", /* Warm White on Dark */
    border: "#E0E0E0", /* Border Gray */
    buttonHover: "#0A1F2E", /* Navy Petrol Darker */
    mutedBackground: "#F0F2F5", /* Gray-Blue Light */
    focus: "#176B87", /* Clinical Blue */
    danger: "#DC2626", /* Red */
    dangerText: "#FAFAF8", /* Warm White */
  },
  "dark-industrial": {
    primary: "#4BA3C3",
    primaryText: "#0F1419",
    secondary: "#0F1419",
    secondaryText: "#F5F5F5",
    accent: "#C9893D",
    accentText: "#0F1419",
    background: "#0F1419",
    surface: "#1A1F2E",
    textPrimary: "#F5F5F5",
    textSecondary: "#A0A0A0",
    textOnDark: "#F5F5F5",
    border: "#3A4152",
    buttonHover: "#5CB8D8",
    mutedBackground: "#2A3142",
    focus: "#4BA3C3",
    danger: "#FF6B6B",
    dangerText: "#0F1419",
  },
  "warm-hospitality": {
    primary: "#0E2A3B",
    primaryText: "#FAFAF8",
    secondary: "#0E2A3B",
    secondaryText: "#FAFAF8",
    accent: "#C9893D",
    accentText: "#FAFAF8",
    background: "#FAFAF8",
    surface: "#FFFFFF",
    textPrimary: "#1A1A1A",
    textSecondary: "#666666",
    textOnDark: "#FAFAF8",
    border: "#E0E0E0",
    buttonHover: "#0A1F2E",
    mutedBackground: "#F0F2F5",
    focus: "#C9893D",
    danger: "#DC2626",
    dangerText: "#FAFAF8",
  },
} satisfies Record<ThemeId, SemanticColorTokens>;

export function resolveColorTheme(theme: ThemeId): SemanticColorTokens {
  return colorThemes[theme];
}
