import { useEffect, useRef, useState } from 'react';
import type { FormaLogoScene } from '@/lib/logo3d';

interface Logo3DProps {
  basePath?: string;
  modelUrl?: string;
  className?: string;
}

export function Logo3D({ basePath = '', modelUrl, className }: Logo3DProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const canvasHostRef = useRef<HTMLDivElement | null>(null);
  const [ready, setReady] = useState(false);
  const [fallback, setFallback] = useState(false);
  const [hintDismissed, setHintDismissed] = useState(false);
  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    const canvasHost = canvasHostRef.current;
    if (!host || !canvasHost) return;

    let cancelled = false;
    let scene: FormaLogoScene | null = null;
    let observer: IntersectionObserver | null = null;

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (!reduced) {
      setShowHint(true);
    }

    const start = async () => {
      if (cancelled || scene) return;
      try {
        const { FormaLogoScene: SceneClass } = await import('@/lib/logo3d');
        if (cancelled) return;

        scene = new SceneClass({
          modelUrl,
          maxDpr: 2,
          onReady: () => {
            if (!cancelled) setReady(true);
          },
          onFirstInteract: () => {
            if (!cancelled) setHintDismissed(true);
          },
          onFallback: () => {
            if (!cancelled) setFallback(true);
          },
        });
        await scene.mount(canvasHost);
      } catch {
        if (!cancelled) setFallback(true);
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

    return () => {
      cancelled = true;
      observer?.disconnect();
      scene?.dispose();
    };
  }, [modelUrl]);

  const cleanBase = basePath.replace(/\/$/, '');

  return (
    <div
      ref={hostRef}
      className={className ? `hero-logo3d ${className}` : 'hero-logo3d'}
      role="img"
      aria-label="Interactive 3D FormaUI emblem"
    >
      <div className="hero-logo3d__glow" aria-hidden="true" />

      <div
        className={`hero-logo3d__fallback${ready && !fallback ? ' hero-logo3d__fallback--hidden' : ''}`}
        aria-hidden={ready && !fallback}
      >
        <img
          className="hero-logo3d__svg hero-logo3d__svg--light"
          src={`${cleanBase}/logo-mark-light.svg`}
          alt=""
          width="176"
          height="176"
        />
        <img
          className="hero-logo3d__svg hero-logo3d__svg--dark"
          src={`${cleanBase}/logo-mark-dark.svg`}
          alt=""
          width="176"
          height="176"
        />
      </div>

      {!fallback && (
        <div
          ref={canvasHostRef}
          className={`hero-logo3d__canvas${ready ? ' hero-logo3d__canvas--ready' : ''}`}
        />
      )}

      {ready && !fallback && showHint && !hintDismissed && (
        <span className="hero-logo3d__hint" aria-hidden="true">
          Drag to orbit · Double-click to reset
        </span>
      )}
    </div>
  );
}
