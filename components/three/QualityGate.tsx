'use client';

import { useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useProgress } from '@react-three/drei';
import { useSceneStore } from '@/store/scene';

/** Dans le canvas : mesure les FPS pendant 2 s et dégrade en « low » si besoin. */
export function FpsProbe() {
  const frames = useRef(0);
  const start = useRef<number | null>(null);
  const done = useRef(false);
  const { quality, setQuality, setProbing } = useSceneStore();

  useFrame(({ clock }) => {
    if (done.current) return;
    if (quality !== 'high') {
      done.current = true;
      setProbing(false);
      return;
    }
    const t = clock.elapsedTime;
    if (start.current === null) start.current = t;
    frames.current++;
    const elapsed = t - start.current;
    if (elapsed >= 2) {
      done.current = true;
      setProbing(false);
      if (frames.current / elapsed < 40) setQuality('low');
    }
  });
  return null;
}

/**
 * Relaie la progression de chargement (drei) vers le store, pour le Loader hors canvas.
 * Abonnement direct au store drei (pas de hook) + report en microtâche : les chargeurs
 * démarrent pendant le rendu du modèle, et un setState à ce moment-là déclenche
 * l'avertissement React « Cannot update a component while rendering a different component ».
 */
export function ProgressBridge() {
  const setLoad = useSceneStore((s) => s.setLoad);
  useEffect(() => {
    const push = () =>
      queueMicrotask(() => {
        const { progress, active } = useProgress.getState();
        setLoad(progress, active);
      });
    push();
    return useProgress.subscribe(push);
  }, [setLoad]);
  return null;
}
