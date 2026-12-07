'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { useSceneStore } from '@/store/scene';

/** Écran de chargement : logo First Motors + vraie progression du modèle. */
export function Loader() {
  const progress = useSceneStore((s) => s.loadProgress);
  const active = useSceneStore((s) => s.loadActive);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (!active && progress >= 100) {
      const t = setTimeout(() => setHidden(true), 500);
      return () => clearTimeout(t);
    }
  }, [active, progress]);

  // Sécurité : ne jamais bloquer le site si le modèle tarde
  useEffect(() => {
    const t = setTimeout(() => setHidden(true), 6000);
    return () => clearTimeout(t);
  }, []);

  if (hidden) return null;
  const done = !active && progress >= 100;
  return (
    <div
      className={`loader-failsafe fixed inset-0 z-[60] flex flex-col items-center justify-center bg-white transition-opacity duration-500 ${done ? 'opacity-0' : 'opacity-100'}`}
      role="status"
      aria-live="polite"
    >
      <Image
        src="/brand/logo-first-motors.png"
        alt="First Motors"
        width={198}
        height={80}
        priority
      />
      <div className="mt-6 h-0.5 w-48 overflow-hidden bg-ink/10">
        <div
          className="h-full bg-gold-gradient transition-[width] duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="mt-3 text-sm tabular-nums text-ink/60">{Math.round(progress)} %</p>
    </div>
  );
}
