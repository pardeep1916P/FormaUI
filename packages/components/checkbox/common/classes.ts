import { FORMA_PREFIX, createIdPart, cx, joinDescribedBy } from '../../../core/src';

export interface CheckboxClassOptions {
  checked: boolean;
  indeterminate: boolean;
  disabled: boolean;
  hasError: boolean;
  wrapperClass?: string;
}

export function getCheckboxClasses(options: CheckboxClassOptions): string {
  const base = `${FORMA_PREFIX}-checkbox`;

  return cx(
    base,
    options.checked && !options.indeterminate && `${base}--checked`,
    options.indeterminate && `${base}--indeterminate`,
    options.disabled && `${base}--disabled`,
    options.hasError && `${base}--error`,
    options.wrapperClass,
  );
}

export function getCheckboxErrorMessage(error: string | boolean | undefined): string | undefined {
  if (typeof error === 'string') {
    const trimmed = error.trim();
    return trimmed.length > 0 ? trimmed : undefined;
  }

  return undefined;
}

export function getCheckboxIds(baseId: string) {
  return {
    inputId: baseId,
    descriptionId: createIdPart(baseId, 'description'),
    errorId: createIdPart(baseId, 'error'),
  };
}

export function getCheckboxDescribedBy(
  baseId: string,
  hasDescription: boolean,
  hasErrorMessage: boolean,
  callerDescribedBy?: string,
): string | undefined {
  const ids = getCheckboxIds(baseId);
  return joinDescribedBy(
    callerDescribedBy,
    hasDescription && ids.descriptionId,
    hasErrorMessage && ids.errorId,
  );
}
