export const BUTTON_VARIANTS = [
  'primary',
  'secondary',
  'outline',
  'ghost',
  'destructive',
  'link',
] as const;

export type ButtonVariant = (typeof BUTTON_VARIANTS)[number];

export const BUTTON_SIZES = ['sm', 'md', 'lg', 'icon'] as const;

export type ButtonSize = (typeof BUTTON_SIZES)[number];

export const BUTTON_TYPES = ['button', 'submit', 'reset'] as const;

export type ButtonType = (typeof BUTTON_TYPES)[number];

export interface ButtonBaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  type?: ButtonType;
  disabled?: boolean;
  loading?: boolean;
  loadingLabel?: string;
}

export const BUTTON_DEFAULTS = {
  variant: 'primary' as ButtonVariant,
  size: 'md' as ButtonSize,
  type: 'button' as ButtonType,
  disabled: false,
  loading: false,
  loadingLabel: 'Loading',
} as const;
