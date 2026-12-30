import {
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type ComponentPropsWithoutRef,
} from 'react';
import { cx } from '../../../core/src';
import {
  getCheckboxClasses,
  getCheckboxDescribedBy,
  getCheckboxErrorMessage,
  getCheckboxIds,
} from '../common/classes';
import { CHECKBOX_DEFAULTS, type CheckboxBaseProps } from '../spec/contract';

export interface CheckboxProps
  extends
    Omit<
      ComponentPropsWithoutRef<'input'>,
      'type' | 'id' | 'checked' | 'defaultChecked' | 'disabled' | 'required' | 'value'
    >,
    CheckboxBaseProps {
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  wrapperClassName?: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  {
    id,
    label,
    description,
    error = CHECKBOX_DEFAULTS.error,
    checked,
    defaultChecked = CHECKBOX_DEFAULTS.defaultChecked,
    indeterminate = CHECKBOX_DEFAULTS.indeterminate,
    disabled = CHECKBOX_DEFAULTS.disabled,
    required = CHECKBOX_DEFAULTS.required,
    onCheckedChange,
    onChange,
    className,
    wrapperClassName,
    'aria-describedby': ariaDescribedBy,
    ...props
  },
  forwardedRef,
) {
  const generatedId = useId();
  const baseId = id ?? generatedId;
  const ids = getCheckboxIds(baseId);
  const internalRef = useRef<HTMLInputElement | null>(null);
  const [uncontrolledChecked, setUncontrolledChecked] = useState(defaultChecked);

  const isControlled = checked !== undefined;
  const isChecked = isControlled ? checked : uncontrolledChecked;

  const setRef = useCallback(
    (node: HTMLInputElement | null) => {
      internalRef.current = node;
      if (typeof forwardedRef === 'function') {
        forwardedRef(node);
      } else if (forwardedRef) {
        forwardedRef.current = node;
      }
    },
    [forwardedRef],
  );

  useEffect(() => {
    if (internalRef.current) {
      internalRef.current.indeterminate = indeterminate;
    }
  }, [indeterminate, isChecked]);

  const errorMessage = getCheckboxErrorMessage(error);
  const hasError = Boolean(errorMessage) || error === true;
  const describedBy = getCheckboxDescribedBy(
    baseId,
    Boolean(description),
    Boolean(errorMessage),
    ariaDescribedBy,
  );

  function handleChange(event: ChangeEvent<HTMLInputElement>): void {
    const nextChecked = event.target.checked;
    if (!isControlled) {
      setUncontrolledChecked(nextChecked);
    }
    onCheckedChange?.(nextChecked);
    onChange?.(event);
  }

  return (
    <div
      className={getCheckboxClasses({
        checked: isChecked,
        indeterminate,
        disabled,
        hasError,
        wrapperClass: wrapperClassName,
      })}
    >
      <div className="fu-checkbox__row">
        <span className="fu-checkbox__control">
          <input
            {...props}
            ref={setRef}
            id={ids.inputId}
            type="checkbox"
            checked={isChecked}
            required={required}
            disabled={disabled}
            aria-checked={indeterminate ? 'mixed' : undefined}
            aria-invalid={hasError || undefined}
            aria-describedby={describedBy}
            className={cx('fu-checkbox__input', className)}
            onChange={handleChange}
          />
          <span className="fu-checkbox__indicator" aria-hidden="true">
            {indeterminate ? (
              <svg viewBox="0 0 16 16" fill="none" className="fu-checkbox__icon">
                <path d="M3.5 8h9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            ) : isChecked ? (
              <svg viewBox="0 0 16 16" fill="none" className="fu-checkbox__icon">
                <path
                  d="M3.25 8.5L6.5 11.75L12.75 4.75"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            ) : null}
          </span>
        </span>
        {(label || description) && (
          <div className="fu-checkbox__text">
            {label && (
              <label htmlFor={ids.inputId} className="fu-checkbox__label">
                {label}
                {required && (
                  <span className="fu-checkbox__required" aria-hidden="true">
                    *
                  </span>
                )}
              </label>
            )}
            {description && (
              <p id={ids.descriptionId} className="fu-checkbox__description">
                {description}
              </p>
            )}
          </div>
        )}
      </div>
      {errorMessage && (
        <p id={ids.errorId} className="fu-checkbox__error" role="alert">
          {errorMessage}
        </p>
      )}
    </div>
  );
});

Checkbox.displayName = 'FormaCheckbox';
