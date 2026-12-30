export const FORMA_PREFIX = 'fu' as const;

export const THEME_DATA_ATTR = 'data-fu-theme' as const;

export const SUPPORTED_FRAMEWORKS = ['react', 'vue3'] as const;

export type SupportedFramework = (typeof SUPPORTED_FRAMEWORKS)[number];
