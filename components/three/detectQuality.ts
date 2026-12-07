'use client';

import { useEffect } from 'react';
import { useSceneStore, type Quality } from '@/store/scene';

function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

/** Qualité initiale, avant le test de FPS. */
export function detectQuality(): Quality {
  if (typeof window === 'undefined') return 'high';
  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };
  if (!hasWebGL() || nav.connection?.saveData) return 'static';
  const cores = nav.hardwareConcurrency ?? 4;
  const mem = nav.deviceMemory ?? 4;
  if (cores <= 4 || mem <= 3) return 'low';
  return 'high';
}

/** Hook à placer hors du canvas : détecte qualité et préférence de mouvement. */
export function useQualityDetection() {
  const setQuality = useSceneStore((s) => s.setQuality);
  const setReducedMotion = useSceneStore((s) => s.setReducedMotion);
  useEffect(() => {
    setQuality(detectQuality());
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [setQuality, setReducedMotion]);
}
