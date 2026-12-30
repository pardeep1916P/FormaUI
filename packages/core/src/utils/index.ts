export type ClassValue = string | number | boolean | null | undefined;

export function cx(...values: ClassValue[]): string {
  const classes: string[] = [];

  for (const value of values) {
    if (typeof value === 'string') {
      const trimmed = value.trim();
      if (trimmed.length > 0) {
        classes.push(trimmed);
      }
    } else if (typeof value === 'number' && value !== 0) {
      classes.push(String(value));
    }
  }

  return classes.join(' ');
}

export function createIdPart(baseId: string, suffix: string): string {
  return `${baseId}-${suffix}`;
}

export function joinDescribedBy(
  ...ids: Array<string | undefined | null | false>
): string | undefined {
  const valid = ids.filter((id): id is string => typeof id === 'string' && id.trim().length > 0);
  return valid.length > 0 ? valid.join(' ') : undefined;
}
