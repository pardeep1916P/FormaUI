import type {
  CanvasTexture,
  ExtrudeGeometry,
  Group,
  Mesh,
  MeshPhysicalMaterial,
  Object3D,
  Shape,
} from 'three';
import type * as ThreeModule from 'three';
import type { LogoPalette, LogoTheme } from './types';

type THREE = typeof ThreeModule;

const VIEWBOX_CENTER = 16;
const LOGO_SIZE = 2.38;
const SCALE = LOGO_SIZE / 32;

const svgX = (x: number): number => (x - VIEWBOX_CENTER) * SCALE;
const svgY = (y: number): number => (VIEWBOX_CENTER - y) * SCALE;

export const LOGO_PALETTES: Record<LogoTheme, LogoPalette> = {
  light: {
    plinth: 0x18181b,
    plinthMetalness: 0.56,
    plinthRoughness: 0.34,
    plinthClearcoat: 0.24,
    plinthEnvIntensity: 1.2,
    glyph: 0xf6f6f8,
    glyphMetalness: 0.14,
    glyphRoughness: 0.22,
    glyphClearcoat: 0.36,
    glyphEnvIntensity: 1.08,
    accent: 0xa1a1aa,
    accentMetalness: 0.86,
    accentRoughness: 0.2,
    accentEnvIntensity: 1.45,
    backInlay: 0x27272a,
    shadowRgbaInner: 'rgba(9, 9, 11, 0.24)',
    shadowRgbaMid: 'rgba(9, 9, 11, 0.08)',
    keyIntensity: 2.35,
    fillIntensity: 0.9,
    rimIntensity: 1.75,
    ambientIntensity: 0.55,
  },
  dark: {
    plinth: 0xe7e7ec,
    plinthMetalness: 0.22,
    plinthRoughness: 0.28,
    plinthClearcoat: 0.34,
    plinthEnvIntensity: 0.98,
    glyph: 0x18181b,
    glyphMetalness: 0.72,
    glyphRoughness: 0.24,
    glyphClearcoat: 0.42,
    glyphEnvIntensity: 1.35,
    accent: 0x71717a,
    accentMetalness: 0.88,
    accentRoughness: 0.22,
    accentEnvIntensity: 1.4,
    backInlay: 0xd4d4d8,
    shadowRgbaInner: 'rgba(250, 250, 250, 0.12)',
    shadowRgbaMid: 'rgba(250, 250, 250, 0.035)',
    keyIntensity: 2.15,
    fillIntensity: 1.0,
    rimIntensity: 2.1,
    ambientIntensity: 0.48,
  },
};

function createRoundedRectShape(THREE: THREE, width: number, height: number, r: number): Shape {
  const hw = width / 2;
  const hh = height / 2;
  const cr = Math.min(r, hw, hh);
  const shape = new THREE.Shape();

  shape.moveTo(-hw + cr, -hh);
  shape.lineTo(hw - cr, -hh);
  shape.absarc(hw - cr, -hh + cr, cr, -Math.PI / 2, 0, false);
  shape.lineTo(hw, hh - cr);
  shape.absarc(hw - cr, hh - cr, cr, 0, Math.PI / 2, false);
  shape.lineTo(-hw + cr, hh);
  shape.absarc(-hw + cr, hh - cr, cr, Math.PI / 2, Math.PI, false);
  shape.lineTo(-hw, -hh + cr);
  shape.absarc(-hw + cr, -hh + cr, cr, Math.PI, (Math.PI * 3) / 2, false);

  return shape;
}

/** Exact vector contour from `apps/showcase/public/logo-mark-light.svg`. */
function createFormaGlyphShape(THREE: THREE): Shape {
  const shape = new THREE.Shape();
  shape.moveTo(svgX(9), svgY(10.5));
  shape.quadraticCurveTo(svgX(9), svgY(9), svgX(10.5), svgY(9));
  shape.lineTo(svgX(23), svgY(9));
  shape.lineTo(svgX(23), svgY(13.5));
  shape.lineTo(svgX(13.5), svgY(13.5));
  shape.lineTo(svgX(13.5), svgY(16));
  shape.lineTo(svgX(20.5), svgY(16));
  shape.lineTo(svgX(20.5), svgY(20.5));
  shape.lineTo(svgX(13.5), svgY(20.5));
  shape.lineTo(svgX(13.5), svgY(23.5));
  shape.lineTo(svgX(9), svgY(23.5));
  shape.closePath();
  return shape;
}

/** Tiny procedural brushed-aluminum micro-grain roughness map (zero network requests). */
function createBrushedRoughnessTexture(THREE: THREE): CanvasTexture | null {
  const canvas = globalThis.document?.createElement('canvas');
  if (!canvas) return null;
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = '#cfcfcf';
  ctx.fillRect(0, 0, 128, 128);

  // Deterministic pseudo-random horizontal streaks for machined anodized feel.
  let seed = 4219;
  const next = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let y = 0; y < 128; y += 1) {
    const shade = Math.round(188 + next() * 52);
    const alpha = (0.14 + next() * 0.22).toFixed(3);
    ctx.fillStyle = `rgba(${shade}, ${shade}, ${shade}, ${alpha})`;
    ctx.fillRect(0, y, 128, 1);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(1, 2);
  texture.needsUpdate = true;
  return texture;
}

export function createShadowTexture(THREE: THREE, palette: LogoPalette): CanvasTexture | null {
  const canvas = globalThis.document?.createElement('canvas');
  if (!canvas) return null;
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const grad = ctx.createRadialGradient(128, 128, 8, 128, 128, 118);
  grad.addColorStop(0, palette.shadowRgbaInner);
  grad.addColorStop(0.52, palette.shadowRgbaMid);
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export interface FormaLogoAsset {
  group: Group;
  accentMesh: Mesh;
  accentBaseZ: number;
  applyTheme: (theme: LogoTheme) => void;
  dispose: () => void;
}

export function createFormaLogoAsset(THREE: THREE, theme: LogoTheme): FormaLogoAsset {
  const group = new THREE.Group();
  const palette = LOGO_PALETTES[theme];
  const brushedMap = createBrushedRoughnessTexture(THREE);

  const plinthMat = new THREE.MeshPhysicalMaterial({
    color: palette.plinth,
    metalness: palette.plinthMetalness,
    roughness: palette.plinthRoughness,
    roughnessMap: brushedMap,
    clearcoat: palette.plinthClearcoat,
    clearcoatRoughness: 0.24,
    envMapIntensity: palette.plinthEnvIntensity,
  });

  const glyphMat = new THREE.MeshPhysicalMaterial({
    color: palette.glyph,
    metalness: palette.glyphMetalness,
    roughness: palette.glyphRoughness,
    clearcoat: palette.glyphClearcoat,
    clearcoatRoughness: 0.18,
    envMapIntensity: palette.glyphEnvIntensity,
  });

  const accentMat = new THREE.MeshPhysicalMaterial({
    color: palette.accent,
    metalness: palette.accentMetalness,
    roughness: palette.accentRoughness,
    clearcoat: 0.34,
    clearcoatRoughness: 0.15,
    envMapIntensity: palette.accentEnvIntensity,
  });

  const backInlayMat = new THREE.MeshPhysicalMaterial({
    color: palette.backInlay,
    metalness: palette.plinthMetalness * 0.9,
    roughness: 0.36,
    clearcoat: 0.18,
    clearcoatRoughness: 0.3,
    envMapIntensity: palette.plinthEnvIntensity * 0.9,
  });

  const plinthDepth = 0.36;
  const plinthGeo: ExtrudeGeometry = new THREE.ExtrudeGeometry(
    createRoundedRectShape(THREE, 32 * SCALE, 32 * SCALE, 8 * SCALE),
    {
      depth: plinthDepth,
      bevelEnabled: true,
      bevelThickness: 0.085,
      bevelSize: 0.075,
      bevelSegments: 8,
      curveSegments: 24,
    },
  );
  plinthGeo.translate(0, 0, -plinthDepth / 2);

  const plinthMesh = new THREE.Mesh(plinthGeo, plinthMat);
  group.add(plinthMesh);

  // Subtle architectural rear plate so dragging 180 degrees reveals finished hardware detail.
  const backPlateGeo = new THREE.ExtrudeGeometry(
    createRoundedRectShape(THREE, 23.5 * SCALE, 23.5 * SCALE, 4.8 * SCALE),
    {
      depth: 0.032,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.015,
      bevelSegments: 4,
      curveSegments: 18,
    },
  );
  backPlateGeo.translate(0, 0, -0.275);
  const backPlateMesh = new THREE.Mesh(backPlateGeo, backInlayMat);
  group.add(backPlateMesh);

  // Rear mirrored micro-glyph rotated around Y so face normals stay outward-facing.
  const backGlyphGeo = new THREE.ExtrudeGeometry(createFormaGlyphShape(THREE), {
    depth: 0.026,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.012,
    bevelSegments: 3,
    curveSegments: 12,
  });
  backGlyphGeo.scale(0.56, 0.56, 1);
  backGlyphGeo.rotateY(Math.PI);
  backGlyphGeo.translate(0, 0, -0.285);
  const backGlyphMesh = new THREE.Mesh(backGlyphGeo, accentMat);
  group.add(backGlyphMesh);

  // Signature raised F glyph matching `logo-mark-*.svg`.
  const glyphGeo = new THREE.ExtrudeGeometry(createFormaGlyphShape(THREE), {
    depth: 0.14,
    bevelEnabled: true,
    bevelThickness: 0.032,
    bevelSize: 0.028,
    bevelSegments: 6,
    curveSegments: 18,
  });
  glyphGeo.translate(0, 0, 0.258);
  const glyphMesh = new THREE.Mesh(glyphGeo, glyphMat);
  group.add(glyphMesh);

  // Signature floating pixel cube from `<rect x="20" y="20" width="3.5" height="3.5" rx="0.75"/>`.
  const accentSize = 3.5 * SCALE;
  const accentGeo = new THREE.ExtrudeGeometry(
    createRoundedRectShape(THREE, accentSize, accentSize, 0.75 * SCALE),
    {
      depth: 0.155,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.026,
      bevelSegments: 5,
      curveSegments: 14,
    },
  );
  const accentBaseZ = 0.265;
  const accentMesh = new THREE.Mesh(accentGeo, accentMat);
  accentMesh.position.set(svgX(21.75), svgY(21.75), accentBaseZ);
  group.add(accentMesh);

  const materials: MeshPhysicalMaterial[] = [plinthMat, glyphMat, accentMat, backInlayMat];
  const geometries: ExtrudeGeometry[] = [
    plinthGeo,
    backPlateGeo,
    backGlyphGeo,
    glyphGeo,
    accentGeo,
  ];

  const applyTheme = (nextTheme: LogoTheme) => {
    const next = LOGO_PALETTES[nextTheme];
    plinthMat.color.setHex(next.plinth);
    plinthMat.metalness = next.plinthMetalness;
    plinthMat.roughness = next.plinthRoughness;
    plinthMat.clearcoat = next.plinthClearcoat;
    plinthMat.envMapIntensity = next.plinthEnvIntensity;

    glyphMat.color.setHex(next.glyph);
    glyphMat.metalness = next.glyphMetalness;
    glyphMat.roughness = next.glyphRoughness;
    glyphMat.clearcoat = next.glyphClearcoat;
    glyphMat.envMapIntensity = next.glyphEnvIntensity;

    accentMat.color.setHex(next.accent);
    accentMat.metalness = next.accentMetalness;
    accentMat.roughness = next.accentRoughness;
    accentMat.envMapIntensity = next.accentEnvIntensity;

    backInlayMat.color.setHex(next.backInlay);
    backInlayMat.metalness = next.plinthMetalness * 0.9;
    backInlayMat.envMapIntensity = next.plinthEnvIntensity * 0.9;
  };

  const dispose = () => {
    geometries.forEach((g) => g.dispose());
    materials.forEach((m) => m.dispose());
    brushedMap?.dispose();
  };

  return { group, accentMesh, accentBaseZ, applyTheme, dispose };
}

/** Optional lazy GLB/GLTF loader hook — never bundled unless a `modelUrl` is provided. */
export async function loadOptionalGltfModel(url: string): Promise<Object3D> {
  const { GLTFLoader } = await import('three/examples/jsm/loaders/GLTFLoader.js');
  const loader = new GLTFLoader();
  const gltf = await loader.loadAsync(url);
  return gltf.scene;
}
