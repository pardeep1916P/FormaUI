import { FORMA_PREFIX, cx } from '../../../core/src';
import { BUTTON_DEFAULTS, type ButtonSize, type ButtonVariant } from '../spec/contract';

export interface ButtonClassOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  className?: string;
}

export function getButtonClasses(options: ButtonClassOptions = {}): string {
  const variant = options.variant ?? BUTTON_DEFAULTS.variant;
  const size = options.size ?? BUTTON_DEFAULTS.size;
  const loading = options.loading ?? BUTTON_DEFAULTS.loading;
  const base = `${FORMA_PREFIX}-button`;

  return cx(
    base,
    `${base}--${variant}`,
    `${base}--${size}`,
    loading && `${base}--loading`,
    options.className,
  );
}
