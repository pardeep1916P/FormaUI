<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';
import type { FormaLogoScene } from '@/lib/logo3d';

const props = withDefaults(
  defineProps<{
    basePath?: string;
    modelUrl?: string;
  }>(),
  {
    basePath: '',
    modelUrl: undefined,
  },
);

const hostRef = ref<HTMLDivElement | null>(null);
const canvasHostRef = ref<HTMLDivElement | null>(null);
const ready = ref(false);
const fallback = ref(false);
const hintDismissed = ref(false);
const showHint = ref(false);

let scene: FormaLogoScene | null = null;
let observer: IntersectionObserver | null = null;
let cancelled = false;

onMounted(() => {
  const host = hostRef.value;
  const canvasHost = canvasHostRef.value;
  if (!host || !canvasHost) return;

  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  showHint.value = !reduced;

  const start = async () => {
    if (cancelled || scene) return;
    try {
      const { FormaLogoScene: SceneClass } = await import('@/lib/logo3d');
      if (cancelled) return;

      scene = new SceneClass({
        modelUrl: props.modelUrl,
        maxDpr: 2,
        onReady: () => {
          if (!cancelled) ready.value = true;
        },
        onFirstInteract: () => {
          if (!cancelled) hintDismissed.value = true;
        },
        onFallback: () => {
          if (!cancelled) fallback.value = true;
        },
      });
      await scene.mount(canvasHost);
    } catch {
      if (!cancelled) fallback.value = true;
    }
  };

  if (typeof IntersectionObserver !== 'undefined') {
    observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer?.disconnect();
          observer = null;
          void start();
        }
      },
      { rootMargin: '160px' },
    );
    observer.observe(host);
  } else {
    void start();
  }
});

onBeforeUnmount(() => {
  cancelled = true;
  observer?.disconnect();
  scene?.dispose();
  scene = null;
});
</script>

<template>
  <div class="hero-logo3d" role="img" aria-label="Interactive 3D FormaUI emblem" ref="hostRef">
    <div class="hero-logo3d__glow" aria-hidden="true" />
    <div
      class="hero-logo3d__fallback"
      :class="{ 'hero-logo3d__fallback--hidden': ready && !fallback }"
      :aria-hidden="ready && !fallback"
    >
      <img
        class="hero-logo3d__svg hero-logo3d__svg--light"
        :src="`${props.basePath.replace(/\/$/, '')}/logo-mark-light.svg`"
        alt=""
        width="176"
        height="176"
      />
      <img
        class="hero-logo3d__svg hero-logo3d__svg--dark"
        :src="`${props.basePath.replace(/\/$/, '')}/logo-mark-dark.svg`"
        alt=""
        width="176"
        height="176"
      />
    </div>
    <div
      v-if="!fallback"
      ref="canvasHostRef"
      class="hero-logo3d__canvas"
      :class="{ 'hero-logo3d__canvas--ready': ready }"
    />
    <span
      v-if="ready && !fallback && showHint && !hintDismissed"
      class="hero-logo3d__hint"
      aria-hidden="true"
    >
      Drag to orbit · Double-click to reset
    </span>
  </div>
</template>
