import { THEME_DATA_ATTR } from '../constants';

export const THEME_NAMES = ['light', 'dark'] as const;

export type ThemeName = (typeof THEME_NAMES)[number];

export const DEFAULT_THEME: ThemeName = 'light';

export const THEME_ATTRIBUTE = THEME_DATA_ATTR;

export function isThemeName(value: unknown): value is ThemeName {
  return value === 'light' || value === 'dark';
}

export function resolveTheme(value: unknown, fallback: ThemeName = DEFAULT_THEME): ThemeName {
  return isThemeName(value) ? value : fallback;
}
