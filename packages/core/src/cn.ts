export type ClassValue = string | number | boolean | null | undefined | ClassValue[];

/**
 * Tiny zero-dependency className joiner tailored for FormaUI BEM classes.
 * Works identically in TypeScript, JavaScript, React, Vue, Svelte, Angular, and SolidJS.
 */
export function cn(...inputs: ClassValue[]): string {
  const out: string[] = [];

  for (const input of inputs) {
    if (!input) continue;
    if (typeof input === 'string' || typeof input === 'number') {
      out.push(String(input));
    } else if (Array.isArray(input)) {
      const nested = cn(...input);
      if (nested) out.push(nested);
    }
  }

  return out.join(' ');
}
