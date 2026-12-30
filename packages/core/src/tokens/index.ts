export const COLOR_TOKENS = {
  bg: '--fu-color-bg',
  surface: '--fu-color-surface',
  surfaceMuted: '--fu-color-surface-muted',
  fg: '--fu-color-fg',
  fgMuted: '--fu-color-fg-muted',
  border: '--fu-color-border',
  borderStrong: '--fu-color-border-strong',
  primary: '--fu-color-primary',
  primaryHover: '--fu-color-primary-hover',
  primaryFg: '--fu-color-primary-fg',
  secondary: '--fu-color-secondary',
  secondaryHover: '--fu-color-secondary-hover',
  secondaryFg: '--fu-color-secondary-fg',
  destructive: '--fu-color-destructive',
  destructiveHover: '--fu-color-destructive-hover',
  destructiveFg: '--fu-color-destructive-fg',
  accent: '--fu-color-accent',
  accentFg: '--fu-color-accent-fg',
  focusRing: '--fu-color-focus-ring',
  backdrop: '--fu-color-backdrop',
  error: '--fu-color-error',
  errorBg: '--fu-color-error-bg',
} as const;

export const SPACE_TOKENS = {
  1: '--fu-space-1',
  2: '--fu-space-2',
  3: '--fu-space-3',
  4: '--fu-space-4',
  5: '--fu-space-5',
  6: '--fu-space-6',
  8: '--fu-space-8',
} as const;

export const RADIUS_TOKENS = {
  sm: '--fu-radius-sm',
  md: '--fu-radius-md',
  lg: '--fu-radius-lg',
  full: '--fu-radius-full',
} as const;

export const SHADOW_TOKENS = {
  sm: '--fu-shadow-sm',
  md: '--fu-shadow-md',
  lg: '--fu-shadow-lg',
} as const;

export const TYPOGRAPHY_TOKENS = {
  fontSans: '--fu-font-sans',
  fontMono: '--fu-font-mono',
  textXs: '--fu-text-xs',
  textSm: '--fu-text-sm',
  textMd: '--fu-text-md',
  textLg: '--fu-text-lg',
  textXl: '--fu-text-xl',
  leadingTight: '--fu-leading-tight',
  leadingNormal: '--fu-leading-normal',
  fontNormal: '--fu-font-normal',
  fontMedium: '--fu-font-medium',
  fontSemibold: '--fu-font-semibold',
  fontBold: '--fu-font-bold',
} as const;

export type ColorTokenName = (typeof COLOR_TOKENS)[keyof typeof COLOR_TOKENS];
export type SpaceTokenName = (typeof SPACE_TOKENS)[keyof typeof SPACE_TOKENS];
export type RadiusTokenName = (typeof RADIUS_TOKENS)[keyof typeof RADIUS_TOKENS];
export type ShadowTokenName = (typeof SHADOW_TOKENS)[keyof typeof SHADOW_TOKENS];
export type TypographyTokenName = (typeof TYPOGRAPHY_TOKENS)[keyof typeof TYPOGRAPHY_TOKENS];

export function cssVar(tokenName: `--fu-${string}`, fallback?: string): string {
  return fallback ? `var(${tokenName}, ${fallback})` : `var(${tokenName})`;
}
