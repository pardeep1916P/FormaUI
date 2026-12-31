import type {
  AmbientLight,
  CanvasTexture,
  DirectionalLight,
  Mesh,
  MeshBasicMaterial,
  Object3D,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  WebGLRenderer,
  WebGLRenderTarget,
} from 'three';
import type * as ThreeModule from 'three';
import {
  LOGO_PALETTES,
  createFormaLogoAsset,
  createShadowTexture,
  loadOptionalGltfModel,
  type FormaLogoAsset,
} from './assets';
import { createInteractionController, type InteractionController } from './interaction';
import type { Logo3DOptions, LogoTheme } from './types';

type THREE = typeof ThreeModule;

function detectDocumentTheme(): LogoTheme {
  const attr = globalThis.document?.documentElement?.getAttribute('data-theme');
  return attr === 'dark' ? 'dark' : 'light';
}

function prefersReducedMotion(): boolean {
  return Boolean(globalThis.window?.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
}

export function isWebGLAvailable(): boolean {
  const canvas = globalThis.document?.createElement('canvas');
  if (!canvas) return false;
  try {
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

/** Lightweight procedural studio softbox environment for crisp anodized/ceramic reflections. */
function buildStudioEnvironment(THREE: THREE, renderer: WebGLRenderer): WebGLRenderTarget {
  const pmrem = new THREE.PMREMGenerator(renderer);

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x1f1f23);

  const panels: Array<{
    size: [number, number];
    pos: [number, number, number];
    rot: [number, number, number];
    color: number;
  }> = [
    // Overhead softbox
    { size: [10, 6], pos: [0, 5.5, 1.5], rot: [Math.PI / 2, 0, 0], color: 0xffffff },
    // Key strip right-front
    { size: [3.2, 8], pos: [5.5, 1.5, 4.5], rot: [0, -Math.PI / 3.2, 0], color: 0xfafafa },
    // Cool-neutral rim left-back
    { size: [4.5, 8], pos: [-5.5, 1.8, -3.5], rot: [0, Math.PI / 1.5, 0], color: 0xe4e4ef },
    // Low subtle bounce fill
    { size: [12, 5], pos: [0, -5, 2], rot: [-Math.PI / 2, 0, 0], color: 0x52525b },
  ];

  const disposableGeos: PlaneGeometry[] = [];
  const disposableMats: MeshBasicMaterial[] = [];

  for (const panel of panels) {
    const geo = new THREE.PlaneGeometry(panel.size[0], panel.size[1]);
    const mat = new THREE.MeshBasicMaterial({ color: panel.color, side: THREE.DoubleSide });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(...panel.pos);
    mesh.rotation.set(...panel.rot);
    envScene.add(mesh);
    disposableGeos.push(geo);
    disposableMats.push(mat);
  }

  const target = pmrem.fromScene(envScene, 0.045);

  disposableGeos.forEach((g) => g.dispose());
  disposableMats.forEach((m) => m.dispose());
  pmrem.dispose();

  return target;
}

export class FormaLogoScene {
  private readonly options: Logo3DOptions;
  private container: HTMLElement | null = null;
  private THREE: THREE | null = null;
  private renderer: WebGLRenderer | null = null;
  private scene: Scene | null = null;
  private camera: PerspectiveCamera | null = null;
  private envTarget: WebGLRenderTarget | null = null;
  private asset: FormaLogoAsset | null = null;
  private externalModel: Object3D | null = null;
  private interaction: InteractionController | null = null;
  private shadowMesh: Mesh | null = null;
  private shadowGeo: PlaneGeometry | null = null;
  private shadowMat: MeshBasicMaterial | null = null;
  private shadowTex: CanvasTexture | null = null;
  private ambientLight: AmbientLight | null = null;
  private keyLight: DirectionalLight | null = null;
  private fillLight: DirectionalLight | null = null;
  private rimLight: DirectionalLight | null = null;

  private resizeObserver: ResizeObserver | null = null;
  private intersectionObserver: IntersectionObserver | null = null;
  private themeObserver: MutationObserver | null = null;
  private motionMedia: MediaQueryList | null = null;

  private rafId: number | null = null;
  private lastTime = 0;
  private elapsed = 0;
  private isVisible = true;
  private isTabVisible = true;
  private isDisposed = false;
  private reducedMotion = false;
  private currentTheme: LogoTheme;
  private hasRenderedFirstFrame = false;

  // Smoothed display values (exponential damping for zero stutter).
  private smoothRotX = 0.14;
  private smoothRotY = -0.38;
  private smoothScale = 1;
  private smoothAccentZ = 0;
  private smoothKeyBoost = 0;

  constructor(options: Logo3DOptions = {}) {
    this.options = options;
    this.currentTheme = options.theme ?? detectDocumentTheme();
  }

  async mount(container: HTMLElement): Promise<void> {
    if (this.isDisposed) return;
    this.container = container;
    this.reducedMotion = prefersReducedMotion();

    if (!isWebGLAvailable()) {
      this.options.onFallback?.('webgl-unavailable');
      return;
    }

    let THREE: THREE;
    try {
      THREE = await import('three');
    } catch {
      this.options.onFallback?.('three-load-failed');
      return;
    }

    if (this.isDisposed || !this.container) return;
    this.THREE = THREE;

    let renderer: WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      this.options.onFallback?.('webgl-context-failed');
      return;
    }

    const maxDpr = Math.min(Math.max(this.options.maxDpr ?? 2, 1), 2);
    renderer.setPixelRatio(Math.min(globalThis.window?.devicePixelRatio ?? 1, maxDpr));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    renderer.setClearColor(0x000000, 0);

    const canvas = renderer.domElement;
    canvas.setAttribute('aria-hidden', 'true');
    canvas.style.display = 'block';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.addEventListener('webglcontextlost', this.handleContextLost, false);
    this.container.appendChild(canvas);
    this.renderer = renderer;

    const scene = new THREE.Scene();
    this.scene = scene;

    const envTarget = buildStudioEnvironment(THREE, renderer);
    scene.environment = envTarget.texture;
    this.envTarget = envTarget;

    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 40);
    camera.position.set(0, 0.12, 6.4);
    this.camera = camera;

    // Restrained studio lighting rig.
    const palette = LOGO_PALETTES[this.currentTheme];
    const ambientLight = new THREE.AmbientLight(0xffffff, palette.ambientIntensity);
    const keyLight = new THREE.DirectionalLight(0xffffff, palette.keyIntensity);
    keyLight.position.set(4.2, 4.8, 5.2);
    const fillLight = new THREE.DirectionalLight(0xe4e4ec, palette.fillIntensity);
    fillLight.position.set(-4.5, -1.2, 3.2);
    const rimLight = new THREE.DirectionalLight(0xffffff, palette.rimIntensity);
    rimLight.position.set(-2.8, 3.4, -4.5);

    scene.add(ambientLight, keyLight, fillLight, rimLight);
    this.ambientLight = ambientLight;
    this.keyLight = keyLight;
    this.fillLight = fillLight;
    this.rimLight = rimLight;

    // Build logo geometry or optionally load an external GLB/GLTF asset.
    if (this.options.modelUrl) {
      try {
        const loaded = await loadOptionalGltfModel(this.options.modelUrl);
        if (this.isDisposed) return;
        this.externalModel = loaded;
        scene.add(loaded);
      } catch {
        this.mountProceduralAsset(THREE, scene);
      }
    } else {
      this.mountProceduralAsset(THREE, scene);
    }

    // Soft dynamic contact shadow beneath the emblem (no expensive shadow map pass).
    const shadowTex = createShadowTexture(THREE, palette);
    if (shadowTex) {
      const shadowGeo = new THREE.PlaneGeometry(3.4, 3.4);
      const shadowMat = new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.9,
      });
      const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
      shadowMesh.rotation.x = -Math.PI / 2;
      shadowMesh.position.set(0, -1.58, 0);
      scene.add(shadowMesh);
      this.shadowTex = shadowTex;
      this.shadowGeo = shadowGeo;
      this.shadowMat = shadowMat;
      this.shadowMesh = shadowMesh;
    }

    this.interaction = createInteractionController(container, {
      interactive: (this.options.interactive ?? true) && !this.reducedMotion,
      scrollParallax: (this.options.scrollParallax ?? true) && !this.reducedMotion,
      onFirstInteract: this.options.onFirstInteract,
    });

    this.resize();
    this.setupObservers(container);
    this.renderFrame(0);

    if (!this.reducedMotion) {
      this.startLoop();
    }
  }

  private mountProceduralAsset(THREE: THREE, scene: Scene): void {
    const asset = createFormaLogoAsset(THREE, this.currentTheme);
    asset.group.rotation.set(this.smoothRotX, this.smoothRotY, 0);
    scene.add(asset.group);
    this.asset = asset;
    this.smoothAccentZ = asset.accentBaseZ;
  }

  private setupObservers(container: HTMLElement): void {
    if (typeof ResizeObserver !== 'undefined') {
      this.resizeObserver = new ResizeObserver(() => this.resize());
      this.resizeObserver.observe(container);
    }

    if (typeof IntersectionObserver !== 'undefined') {
      this.intersectionObserver = new IntersectionObserver(
        (entries) => {
          this.isVisible = entries.some((entry) => entry.isIntersecting);
          if (this.isVisible && !this.reducedMotion && this.isTabVisible) {
            this.startLoop();
          } else {
            this.stopLoop();
          }
        },
        { threshold: 0.02 },
      );
      this.intersectionObserver.observe(container);
    }

    globalThis.document?.addEventListener('visibilitychange', this.handleVisibilityChange);

    if ((this.options.syncDocumentTheme ?? true) && typeof MutationObserver !== 'undefined') {
      const root = globalThis.document?.documentElement;
      if (root) {
        this.themeObserver = new MutationObserver(() => {
          this.setTheme(detectDocumentTheme());
        });
        this.themeObserver.observe(root, { attributes: true, attributeFilter: ['data-theme'] });
      }
    }

    this.motionMedia = globalThis.window?.matchMedia?.('(prefers-reduced-motion: reduce)') ?? null;
    this.motionMedia?.addEventListener?.('change', this.handleMotionChange);
  }

  private readonly handleContextLost = (event: Event): void => {
    event.preventDefault();
    this.stopLoop();
    this.options.onFallback?.('webgl-context-lost');
  };

  private readonly handleVisibilityChange = (): void => {
    this.isTabVisible = !globalThis.document?.hidden;
    if (this.isTabVisible && this.isVisible && !this.reducedMotion) {
      this.lastTime = 0;
      this.startLoop();
    } else {
      this.stopLoop();
    }
  };

  private readonly handleMotionChange = (event: MediaQueryListEvent): void => {
    this.reducedMotion = event.matches;
    if (this.reducedMotion) {
      this.stopLoop();
      this.interaction?.reset();
      this.renderFrame(0);
    } else if (this.isVisible && this.isTabVisible) {
      this.lastTime = 0;
      this.startLoop();
    }
  };

  setTheme(theme: LogoTheme): void {
    if (this.currentTheme === theme && this.asset) return;
    this.currentTheme = theme;
    const palette = LOGO_PALETTES[theme];

    this.asset?.applyTheme(theme);

    if (this.ambientLight) this.ambientLight.intensity = palette.ambientIntensity;
    if (this.keyLight) this.keyLight.intensity = palette.keyIntensity;
    if (this.fillLight) this.fillLight.intensity = palette.fillIntensity;
    if (this.rimLight) this.rimLight.intensity = palette.rimIntensity;

    if (this.THREE && this.shadowMat) {
      const nextTex = createShadowTexture(this.THREE, palette);
      if (nextTex) {
        this.shadowTex?.dispose();
        this.shadowTex = nextTex;
        this.shadowMat.map = nextTex;
        this.shadowMat.needsUpdate = true;
      }
    }

    if (this.reducedMotion) {
      this.renderFrame(0);
    }
  }

  resize(): void {
    if (!this.container || !this.renderer || !this.camera) return;
    const width = Math.max(this.container.clientWidth, 1);
    const height = Math.max(this.container.clientHeight, 1);
    const maxDpr = Math.min(Math.max(this.options.maxDpr ?? 2, 1), 2);
    this.renderer.setPixelRatio(Math.min(globalThis.window?.devicePixelRatio ?? 1, maxDpr));
    this.renderer.setSize(width, height, false);
    this.camera.aspect = width / height;
    // Slight responsive pullback on narrow canvases so the beveled emblem never clips.
    const baseDist = width < 320 ? 7.2 : 6.4;
    this.camera.position.z = baseDist;
    this.camera.updateProjectionMatrix();

    if (this.reducedMotion) {
      this.renderFrame(0);
    }
  }

  update(dt: number): void {
    if (this.isDisposed) return;
    this.elapsed += dt;
    this.interaction?.step(dt);

    const root = this.asset?.group ?? this.externalModel;
    if (!root) return;

    const palette = LOGO_PALETTES[this.currentTheme];
    const iState = this.interaction?.state;

    // Base signature three-quarter pose inspired by restrained editorial hardware shots.
    const idleYaw = this.reducedMotion ? 0 : Math.sin(this.elapsed * 0.62) * 0.19;
    const idlePitch = this.reducedMotion ? 0 : Math.cos(this.elapsed * 0.48) * 0.065;
    const idleRoll = this.reducedMotion ? 0 : Math.sin(this.elapsed * 0.35) * 0.025;
    const idleBob = this.reducedMotion ? 0 : Math.sin(this.elapsed * 0.92) * 0.085;

    const pointerYaw = iState ? iState.pointerX * 0.32 : 0;
    const pointerPitch = iState ? iState.pointerY * 0.2 : 0;
    const scrollPitch = iState ? iState.scrollProgress * 0.24 : 0;
    const scrollY = iState ? -iState.scrollProgress * 0.22 : 0;

    const targetRotY = -0.36 + idleYaw + pointerYaw + (iState?.dragYaw ?? 0);
    const targetRotX = 0.14 + idlePitch + pointerPitch + scrollPitch + (iState?.dragPitch ?? 0);

    const hoverScale = iState?.isHovered ? 1.04 : 1;
    const clickScale = iState ? iState.clickPulse * 0.045 : 0;
    const targetScale = hoverScale + clickScale;

    const follow = this.reducedMotion ? 1 : 1 - Math.exp(-7.2 * dt);
    const lightFollow = this.reducedMotion ? 1 : 1 - Math.exp(-6.0 * dt);

    this.smoothRotY += (targetRotY - this.smoothRotY) * follow;
    this.smoothRotX += (targetRotX - this.smoothRotX) * follow;
    this.smoothScale += (targetScale - this.smoothScale) * follow;

    root.rotation.set(this.smoothRotX, this.smoothRotY, idleRoll);
    root.position.y = idleBob + scrollY;
    root.scale.setScalar(this.smoothScale);

    // Accent pixel cube floats subtly prouder on hover and click.
    if (this.asset) {
      const hoverLift = iState?.isHovered ? 0.095 : 0;
      const pulseLift = iState ? iState.clickPulse * 0.08 : 0;
      const breathe = this.reducedMotion ? 0 : Math.sin(this.elapsed * 1.35) * 0.018;
      const targetAccentZ = this.asset.accentBaseZ + hoverLift + pulseLift + breathe;
      this.smoothAccentZ += (targetAccentZ - this.smoothAccentZ) * follow;
      this.asset.accentMesh.position.z = this.smoothAccentZ;
    }

    // Restrained hover lighting response.
    const targetBoost = iState?.isHovered ? 0.36 : 0;
    this.smoothKeyBoost += (targetBoost - this.smoothKeyBoost) * lightFollow;
    if (this.keyLight) {
      this.keyLight.intensity = palette.keyIntensity + this.smoothKeyBoost;
    }
    if (this.rimLight) {
      this.rimLight.intensity = palette.rimIntensity + this.smoothKeyBoost * 0.85;
    }

    // Soft contact shadow tracks floating elevation.
    if (this.shadowMesh && this.shadowMat) {
      const shadowScale = 1 - idleBob * 0.55;
      this.shadowMesh.scale.setScalar(shadowScale);
      this.shadowMat.opacity = Math.max(0.55, 0.92 - idleBob * 1.2);
    }
  }

  private renderFrame(dt: number): void {
    if (!this.renderer || !this.scene || !this.camera) return;
    this.update(dt);
    this.renderer.render(this.scene, this.camera);

    if (!this.hasRenderedFirstFrame) {
      this.hasRenderedFirstFrame = true;
      this.options.onReady?.();
    }
  }

  private startLoop(): void {
    if (this.rafId !== null || this.isDisposed || this.reducedMotion) return;
    const tick = (now: number) => {
      if (this.isDisposed || !this.isVisible || !this.isTabVisible || this.reducedMotion) {
        this.rafId = null;
        return;
      }
      if (this.lastTime === 0) this.lastTime = now;
      const dt = Math.min((now - this.lastTime) / 1000, 0.05);
      this.lastTime = now;
      this.renderFrame(dt);
      this.rafId = globalThis.requestAnimationFrame(tick);
    };
    this.rafId = globalThis.requestAnimationFrame(tick);
  }

  private stopLoop(): void {
    if (this.rafId !== null) {
      globalThis.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  dispose(): void {
    if (this.isDisposed) return;
    this.isDisposed = true;
    this.stopLoop();

    this.resizeObserver?.disconnect();
    this.intersectionObserver?.disconnect();
    this.themeObserver?.disconnect();
    this.motionMedia?.removeEventListener?.('change', this.handleMotionChange);
    globalThis.document?.removeEventListener('visibilitychange', this.handleVisibilityChange);

    this.interaction?.dispose();
    this.asset?.dispose();
    this.shadowGeo?.dispose();
    this.shadowMat?.dispose();
    this.shadowTex?.dispose();
    this.envTarget?.dispose();

    if (this.renderer) {
      const canvas = this.renderer.domElement;
      canvas.removeEventListener('webglcontextlost', this.handleContextLost);
      this.renderer.dispose();
      canvas.remove();
    }

    this.container = null;
    this.renderer = null;
    this.scene = null;
    this.camera = null;
    this.asset = null;
    this.externalModel = null;
    this.interaction = null;
    this.shadowMesh = null;
  }
}
