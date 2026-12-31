import type { LogoInteractionState } from './types';

export interface InteractionController {
  readonly state: LogoInteractionState;
  step: (dt: number) => void;
  reset: () => void;
  dispose: () => void;
}

interface InteractionOptions {
  interactive: boolean;
  scrollParallax: boolean;
  onFirstInteract?: () => void;
}

const clamp = (value: number, min: number, max: number): number =>
  Math.max(min, Math.min(max, value));

export function createInteractionController(
  target: HTMLElement,
  options: InteractionOptions,
): InteractionController {
  const state: LogoInteractionState = {
    pointerX: 0,
    pointerY: 0,
    isHovered: false,
    isDragging: false,
    dragYaw: 0,
    dragPitch: 0,
    velocityX: 0,
    velocityY: 0,
    clickPulse: 0,
    scrollProgress: 0,
    idleSinceRelease: 0,
    hasInteracted: false,
  };

  let activePointerId: number | null = null;
  let lastX = 0;
  let lastY = 0;
  let dragDistance = 0;

  const markInteracted = () => {
    if (!state.hasInteracted) {
      state.hasInteracted = true;
      options.onFirstInteract?.();
    }
  };

  const updatePointerNormalized = (clientX: number, clientY: number) => {
    const rect = target.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    state.pointerX = clamp(((clientX - rect.left) / rect.width) * 2 - 1, -1, 1);
    state.pointerY = clamp(((clientY - rect.top) / rect.height) * 2 - 1, -1, 1);
  };

  const onPointerEnter = () => {
    state.isHovered = true;
  };

  const onPointerLeave = () => {
    state.isHovered = false;
    if (!state.isDragging) {
      state.pointerX = 0;
      state.pointerY = 0;
    }
  };

  const onPointerDown = (event: PointerEvent) => {
    if (event.button !== 0 && event.pointerType === 'mouse') return;
    activePointerId = event.pointerId;
    state.isDragging = true;
    state.idleSinceRelease = 0;
    lastX = event.clientX;
    lastY = event.clientY;
    dragDistance = 0;
    target.setPointerCapture?.(event.pointerId);
    target.style.cursor = 'grabbing';
  };

  const onPointerMove = (event: PointerEvent) => {
    updatePointerNormalized(event.clientX, event.clientY);
    if (!state.isDragging || event.pointerId !== activePointerId) return;

    const dx = event.clientX - lastX;
    const dy = event.clientY - lastY;
    lastX = event.clientX;
    lastY = event.clientY;
    dragDistance += Math.hypot(dx, dy);

    const yawDelta = dx * 0.0085;
    const pitchDelta = dy * 0.0065;
    state.dragYaw += yawDelta;
    state.dragPitch = clamp(state.dragPitch + pitchDelta, -1.08, 1.08);
    state.velocityX = yawDelta * 36;
    state.velocityY = pitchDelta * 36;

    if (dragDistance > 6) {
      markInteracted();
    }
  };

  const endDrag = (event: PointerEvent) => {
    if (event.pointerId !== activePointerId) return;
    state.isDragging = false;
    activePointerId = null;
    target.releasePointerCapture?.(event.pointerId);
    target.style.cursor = 'grab';

    if (dragDistance <= 6) {
      // Tasteful micro-pulse on click without spinning wildly.
      state.clickPulse = 1;
      state.velocityX += (state.pointerX >= 0 ? 1 : -1) * 0.9;
      markInteracted();
    }
  };

  const onDoubleClick = () => {
    reset();
  };

  const onScroll = () => {
    const win = globalThis.window;
    if (!win) return;
    const heroSpan = Math.max(win.innerHeight * 0.85, 420);
    state.scrollProgress = clamp(win.scrollY / heroSpan, 0, 1);
  };

  const reset = () => {
    state.dragYaw = 0;
    state.dragPitch = 0;
    state.velocityX = 0;
    state.velocityY = 0;
    state.idleSinceRelease = 0;
  };

  if (options.interactive) {
    target.style.cursor = 'grab';
    target.style.touchAction = 'pan-y';
    target.addEventListener('pointerenter', onPointerEnter);
    target.addEventListener('pointerleave', onPointerLeave);
    target.addEventListener('pointerdown', onPointerDown);
    target.addEventListener('pointermove', onPointerMove);
    target.addEventListener('pointerup', endDrag);
    target.addEventListener('pointercancel', endDrag);
    target.addEventListener('dblclick', onDoubleClick);
  }

  if (options.scrollParallax) {
    onScroll();
    globalThis.window?.addEventListener('scroll', onScroll, { passive: true });
  }

  const step = (dt: number) => {
    // Smooth exponential damping for click impulse.
    state.clickPulse *= Math.exp(-7.5 * dt);
    if (state.clickPulse < 0.001) state.clickPulse = 0;

    if (state.isDragging) return;

    // Apply rotational inertia after drag release.
    const damping = Math.exp(-4.2 * dt);
    state.dragYaw += state.velocityX * dt;
    state.dragPitch = clamp(state.dragPitch + state.velocityY * dt, -1.08, 1.08);
    state.velocityX *= damping;
    state.velocityY *= damping;

    if (Math.hypot(state.velocityX, state.velocityY) < 0.02) {
      state.velocityX = 0;
      state.velocityY = 0;
      state.idleSinceRelease += dt;
    }

    // After idling briefly, gently ease back toward the signature hero angle.
    if (state.idleSinceRelease > 2.2) {
      const returnRate = 1 - Math.exp(-1.15 * dt);
      state.dragYaw += (0 - state.dragYaw) * returnRate;
      state.dragPitch += (0 - state.dragPitch) * returnRate;
    }
  };

  const dispose = () => {
    if (options.interactive) {
      target.removeEventListener('pointerenter', onPointerEnter);
      target.removeEventListener('pointerleave', onPointerLeave);
      target.removeEventListener('pointerdown', onPointerDown);
      target.removeEventListener('pointermove', onPointerMove);
      target.removeEventListener('pointerup', endDrag);
      target.removeEventListener('pointercancel', endDrag);
      target.removeEventListener('dblclick', onDoubleClick);
      target.style.cursor = '';
      target.style.touchAction = '';
    }
    if (options.scrollParallax) {
      globalThis.window?.removeEventListener('scroll', onScroll);
    }
  };

  return { state, step, reset, dispose };
}
