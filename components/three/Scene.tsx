'use client';

import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { AdaptiveDpr } from '@react-three/drei';
import { GeneratorModel } from './GeneratorModel';
import { CameraRig } from './CameraRig';
import { Lights } from './Lights';
import { FpsProbe, ProgressBridge } from './QualityGate';
import { homeSceneState, useSceneStore } from '@/store/scene';

/** Canvas unique de l'accueil, fixe derrière le contenu. */
export default function Scene() {
  const { quality, isRunning, reducedMotion, activeSection, probing, setInvalidate } =
    useSceneStore();
  const idle = activeSection === 'hero' && !reducedMotion;
  const continuous = probing || isRunning || idle;

  return (
    <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
      <Canvas
        frameloop={continuous ? 'always' : 'demand'}
        dpr={quality === 'high' ? [1, 2] : 1}
        camera={{ fov: 32, near: 0.1, far: 60, position: [4.2, 2.3, 5.4] }}
        gl={{ antialias: quality === 'high', alpha: true, powerPreference: 'high-performance' }}
        onCreated={({ invalidate }) => setInvalidate(() => invalidate())}
      >
        <Suspense fallback={null}>
          <Lights quality={quality} />
          <GeneratorModel state={homeSceneState} idle={idle} reducedMotion={reducedMotion} />
          <CameraRig state={homeSceneState} />
        </Suspense>
        <FpsProbe />
        <ProgressBridge />
        {quality === 'high' && <AdaptiveDpr pixelated={false} />}
      </Canvas>
    </div>
  );
}
