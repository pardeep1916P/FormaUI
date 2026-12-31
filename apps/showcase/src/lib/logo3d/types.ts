export type LogoTheme = 'light' | 'dark';

export interface Logo3DOptions {
  /** Initial color theme matching `[data-theme]`. Defaults to `'light'`. */
  theme?: LogoTheme;
  /** Automatically sync with `<html data-theme="...">` changes. Defaults to `true`. */
  syncDocumentTheme?: boolean;
  /** Enable pointer hover & drag-to-orbit interactions. Defaults to `true`. */
  interactive?: boolean;
  /** Enable subtle scroll-linked tilt/parallax. Defaults to `true`. */
  scrollParallax?: boolean;
  /** Optional future GLB/GLTF model URL to replace the procedural logo geometry. */
  modelUrl?: string;
  /** Maximum device pixel ratio cap (clamped between 1 and 2). Defaults to `2`. */
  maxDpr?: number;
  /** Called once the first WebGL frame has been rendered. */
  onReady?: () => void;
  /** Called after the user drags the logo for the first time (useful for dismissing hints). */
  onFirstInteract?: () => void;
  /** Called when WebGL is unavailable, context is lost, or asset initialization fails. */
  onFallback?: (reason: string) => void;
}

export interface LogoPalette {
  plinth: number;
  plinthMetalness: number;
  plinthRoughness: number;
  plinthClearcoat: number;
  plinthEnvIntensity: number;
  glyph: number;
  glyphMetalness: number;
  glyphRoughness: number;
  glyphClearcoat: number;
  glyphEnvIntensity: number;
  accent: number;
  accentMetalness: number;
  accentRoughness: number;
  accentEnvIntensity: number;
  backInlay: number;
  shadowRgbaInner: string;
  shadowRgbaMid: string;
  keyIntensity: number;
  fillIntensity: number;
  rimIntensity: number;
  ambientIntensity: number;
}

export interface LogoInteractionState {
  pointerX: number;
  pointerY: number;
  isHovered: boolean;
  isDragging: boolean;
  dragYaw: number;
  dragPitch: number;
  velocityX: number;
  velocityY: number;
  clickPulse: number;
  scrollProgress: number;
  idleSinceRelease: number;
  hasInteracted: boolean;
}
