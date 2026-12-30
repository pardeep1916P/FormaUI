import { FORMA_PREFIX, createIdPart, cx } from '../../../core/src';

export const DIALOG_BASE_CLASS = `${FORMA_PREFIX}-dialog`;

export function getDialogClasses(className?: string): string {
  return cx(DIALOG_BASE_CLASS, className);
}

export function getDialogPartClass(part: string, className?: string): string {
  return cx(`${DIALOG_BASE_CLASS}__${part}`, className);
}

export function getDialogIds(baseId: string) {
  return {
    contentId: createIdPart(baseId, 'content'),
    titleId: createIdPart(baseId, 'title'),
    descriptionId: createIdPart(baseId, 'description'),
  };
}
