'use client';

import { Suspense, useEffect, useMemo, useState } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { gsap } from 'gsap';
import { GeneratorModel } from './GeneratorModel';
import { Lights } from './Lights';
import { initialSceneState, type SceneState } from '@/store/scene';

function Invalidator({ state, flags }: { state: SceneState; flags: unknown }) {
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    // pendant les tweens, on demande des images
    const tick = () => invalidate();
    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, [invalidate, state, flags]);
  return null;
}

/** Viewer interactif d'une fiche produit : OrbitControls + Ouvrir / Démonter / Démarrer. */
export default function ProductViewer() {
  const state = useMemo<SceneState>(() => ({ ...initialSceneState(), rotY: 0, shiftX: 0 }), []);
  const [open, setOpen] = useState(false);
  const [exploded, setExploded] = useState(false);
  const [running, setRunning] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches), []);

  const tween = (vars: gsap.TweenVars) =>
    gsap.to(state, {
      ...vars,
      duration: reduced ? 0 : 1.2,
      ease: 'power2.inOut',
      overwrite: 'auto',
    });

  const toggleOpen = () => {
    const v = !open;
    setOpen(v);
    tween({ door: v ? 1 : 0, roof: v ? 1 : 0 });
  };
  const toggleExplode = () => {
    const v = !exploded;
    setExploded(v);
    tween({ explode: v ? 1 : 0, dim: v ? 1 : 0, highlight: v ? 1 : 0, labels: v ? 1 : 0 });
  };
  const toggleRun = () => {
    const v = !running;
    setRunning(v);
    tween({ fanSpeed: v ? 14 : 0, screenOn: v ? 1 : 0 });
  };

  const btn = (active: boolean) =>
    `min-h-11 rounded-full border px-5 py-2 text-sm font-semibold transition-colors ${active ? 'border-gold bg-gold text-luxe' : 'border-paper/40 text-paper hover:border-gold'}`;

  return (
    <div className="relative overflow-hidden rounded-3xl bg-[radial-gradient(circle_at_50%_40%,#2a2218,#0b0b0c_70%)]">
      <div className="aspect-[4/3] w-full md:aspect-[16/10]">
        <Canvas
          frameloop={running ? 'always' : 'demand'}
          dpr={[1, 2]}
          camera={{ fov: 32, position: [5, 2.6, 6], near: 0.1, far: 60 }}
          gl={{ antialias: true, alpha: true }}
        >
          <Suspense fallback={null}>
            <Lights quality="high" />
            <GeneratorModel state={state} reducedMotion={reduced} />
          </Suspense>
          <OrbitControls
            target={[0, 0.9, 0]}
            enablePan={false}
            minDistance={3}
            maxDistance={12}
            maxPolarAngle={Math.PI / 2.05}
            makeDefault
          />
          <Invalidator state={state} flags={[open, exploded, running]} />
        </Canvas>
      </div>
      <div
        className="absolute inset-x-0 bottom-0 flex flex-wrap justify-center gap-2 p-4"
        role="group"
        aria-label="Commandes du modèle 3D"
      >
        <button type="button" className={btn(open)} aria-pressed={open} onClick={toggleOpen}>
          Ouvrir
        </button>
        <button
          type="button"
          className={btn(exploded)}
          aria-pressed={exploded}
          onClick={toggleExplode}
        >
          Démonter
        </button>
        <button type="button" className={btn(running)} aria-pressed={running} onClick={toggleRun}>
          Démarrer
        </button>
      </div>
      <p className="absolute left-4 top-4 text-xs text-paper/60">
        Glissez pour tourner · modèle illustratif
      </p>
    </div>
  );
}
