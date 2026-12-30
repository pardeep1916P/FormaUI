import { FORMA_PREFIX, createIdPart, cx, joinDescribedBy } from '../../../core/src';

export interface InputStateOptions {
  hasError: boolean;
  disabled: boolean;
  readOnly: boolean;
  wrapperClass?: string;
}

export function getInputFieldClasses(options: InputStateOptions): string {
  const base = `${FORMA_PREFIX}-input-field`;

  return cx(
    base,
    options.hasError && `${base}--error`,
    options.disabled && `${base}--disabled`,
    options.readOnly && `${base}--readonly`,
    options.wrapperClass,
  );
}

export function getInputControlClasses(className?: string): string {
  return cx(`${FORMA_PREFIX}-input-field__control`, className);
}

export function getInputErrorMessage(error: string | boolean | undefined): string | undefined {
  if (typeof error === 'string') {
    const trimmed = error.trim();
    return trimmed.length > 0 ? trimmed : undefined;
  }

  return undefined;
}

export function getInputIds(baseId: string) {
  return {
    inputId: baseId,
    descriptionId: createIdPart(baseId, 'description'),
    errorId: createIdPart(baseId, 'error'),
  };
}

export function getInputDescribedBy(
  baseId: string,
  hasDescription: boolean,
  hasErrorMessage: boolean,
  callerDescribedBy?: string,
): string | undefined {
  const ids = getInputIds(baseId);
  return joinDescribedBy(
    callerDescribedBy,
    hasDescription && ids.descriptionId,
    hasErrorMessage && ids.errorId,
  );
}
