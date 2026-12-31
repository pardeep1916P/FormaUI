/// <reference types="astro/client" />

declare module '@formaui/tokens/css';
declare module '@formaui/styles/css';
declare module '@formaui/styles/css/reset';

declare module 'node:fs' {
  export function existsSync(path: string): boolean;
  export function readFileSync(path: string, encoding: 'utf8'): string;
}

declare module 'node:process' {
  export function cwd(): string;
}

declare module 'node:path' {
  export function dirname(p: string): string;
  export function join(...paths: string[]): string;
  export function resolve(...paths: string[]): string;
}

declare module 'node:url' {
  export function fileURLToPath(url: string | URL): string;
}
