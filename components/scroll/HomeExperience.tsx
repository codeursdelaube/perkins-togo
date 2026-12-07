'use client';

import { useRef, type ReactNode } from 'react';
import dynamic from 'next/dynamic';
import { useHomeTimeline } from './useHomeTimeline';
import { useQualityDetection } from '@/components/three/detectQuality';
import { StaticFallback } from '@/components/three/StaticFallback';
import { Loader } from '@/components/ui/Loader';
import { useSceneStore } from '@/store/scene';

// 3D chargée après le premier rendu, jamais côté serveur
const Scene = dynamic(() => import('@/components/three/Scene'), { ssr: false });

export function HomeExperience({ children }: { children: ReactNode }) {
  const container = useRef<HTMLDivElement>(null);
  const bg = useRef<HTMLDivElement>(null);
  const quality = useSceneStore((s) => s.quality);
  useQualityDetection();
  useHomeTimeline(container, bg);

  return (
    <>
      <div ref={bg} className="fixed inset-0 -z-10 bg-studio" aria-hidden="true" />
      {quality === 'static' ? (
        <StaticFallback />
      ) : (
        <>
          <Scene />
          <Loader />
        </>
      )}
      <div ref={container} data-home className="relative">
        {children}
      </div>
    </>
  );
}
