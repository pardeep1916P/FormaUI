import { forwardRef, type ComponentPropsWithoutRef } from 'react';
import { getButtonClasses } from '../common/classes';
import { BUTTON_DEFAULTS, type ButtonBaseProps, type ButtonType } from '../spec/contract';

export interface ButtonProps
  extends Omit<ComponentPropsWithoutRef<'button'>, 'type' | 'disabled'>, ButtonBaseProps {
  type?: ButtonType;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = BUTTON_DEFAULTS.variant,
    size = BUTTON_DEFAULTS.size,
    type = BUTTON_DEFAULTS.type,
    disabled = BUTTON_DEFAULTS.disabled,
    loading = BUTTON_DEFAULTS.loading,
    loadingLabel = BUTTON_DEFAULTS.loadingLabel,
    className,
    children,
    ...props
  },
  ref,
) {
  const isDisabled = disabled || loading;

  return (
    <button
      {...props}
      ref={ref}
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={getButtonClasses({ variant, size, loading, className })}
    >
      {loading && (
        <>
          <span className="fu-button__spinner" aria-hidden="true" />
          <span className="fu-sr-only">{loadingLabel}</span>
        </>
      )}
      {size === 'icon' ? children : <span className="fu-button__label">{children}</span>}
    </button>
  );
});

Button.displayName = 'FormaButton';
