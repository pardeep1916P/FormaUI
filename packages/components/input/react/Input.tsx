import { forwardRef, useId, type ComponentPropsWithoutRef } from 'react';
import { cx } from '../../../core/src';
import {
  getInputControlClasses,
  getInputDescribedBy,
  getInputErrorMessage,
  getInputFieldClasses,
  getInputIds,
} from '../common/classes';
import { INPUT_DEFAULTS, type InputBaseProps, type InputType } from '../spec/contract';

export interface InputProps
  extends
    Omit<ComponentPropsWithoutRef<'input'>, 'type' | 'id' | 'disabled' | 'required'>,
    InputBaseProps {
  type?: InputType;
  wrapperClassName?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    id,
    type = INPUT_DEFAULTS.type,
    label,
    hideLabel = INPUT_DEFAULTS.hideLabel,
    description,
    error = INPUT_DEFAULTS.error,
    required = INPUT_DEFAULTS.required,
    disabled = INPUT_DEFAULTS.disabled,
    readOnly = false,
    className,
    wrapperClassName,
    'aria-describedby': ariaDescribedBy,
    ...props
  },
  ref,
) {
  const generatedId = useId();
  const baseId = id ?? generatedId;
  const ids = getInputIds(baseId);
  const errorMessage = getInputErrorMessage(error);
  const hasError = Boolean(errorMessage) || error === true;
  const describedBy = getInputDescribedBy(
    baseId,
    Boolean(description),
    Boolean(errorMessage),
    ariaDescribedBy,
  );

  return (
    <div
      className={getInputFieldClasses({
        hasError,
        disabled,
        readOnly,
        wrapperClass: wrapperClassName,
      })}
    >
      {label && (
        <label
          htmlFor={ids.inputId}
          className={cx('fu-input-field__label', hideLabel && 'fu-sr-only')}
        >
          {label}
          {required && (
            <span className="fu-input-field__required" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}
      <input
        {...props}
        ref={ref}
        id={ids.inputId}
        type={type}
        required={required}
        disabled={disabled}
        readOnly={readOnly}
        aria-invalid={hasError || undefined}
        aria-describedby={describedBy}
        className={getInputControlClasses(className)}
      />
      {description && (
        <p id={ids.descriptionId} className="fu-input-field__description">
          {description}
        </p>
      )}
      {errorMessage && (
        <p id={ids.errorId} className="fu-input-field__error" role="alert">
          {errorMessage}
        </p>
      )}
    </div>
  );
});

Input.displayName = 'FormaInput';
