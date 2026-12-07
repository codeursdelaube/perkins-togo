'use client';

import { Suspense, useCallback, useEffect, useMemo, useReducer, useRef } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { GeneratorModel } from '@/components/three/GeneratorModel';
import { Lights } from '@/components/three/Lights';
import { initialSceneState, type SceneState } from '@/store/scene';

type Key =
  'explode' | 'door' | 'roof' | 'fanSpeed' | 'screenOn' | 'dim' | 'highlight' | 'labels' | 'rotY';
const SLIDERS: { k: Key; min: number; max: number; step: number }[] = [
  { k: 'explode', min: 0, max: 1, step: 0.01 },
  { k: 'door', min: 0, max: 1, step: 0.01 },
  { k: 'roof', min: 0, max: 1, step: 0.01 },
  { k: 'fanSpeed', min: 0, max: 20, step: 0.1 },
  { k: 'screenOn', min: 0, max: 1, step: 0.01 },
  { k: 'dim', min: 0, max: 1, step: 0.01 },
  { k: 'highlight', min: 0, max: 1, step: 0.01 },
  { k: 'labels', min: 0, max: 1, step: 0.01 },
  { k: 'rotY', min: -Math.PI, max: Math.PI, step: 0.01 },
];

type ExportFn = () => void;

/** Enregistre une fonction d'export de l'image courante du canvas. */
function Exporter({ onReady }: { onReady: (fn: ExportFn) => void }) {
  const gl = useThree((s) => s.gl);
  const scene = useThree((s) => s.scene);
  const camera = useThree((s) => s.camera);
  useEffect(() => {
    onReady(() => {
      gl.render(scene, camera);
      const a = document.createElement('a');
      a.href = gl.domElement.toDataURL('image/webp', 0.9);
      a.download = 'generator.webp';
      a.click();
    });
  }, [gl, scene, camera, onReady]);
  return null;
}

/** Page de validation du modèle (noindex, hors sitemap). */
export default function DevModelPage() {
  const state = useMemo<SceneState>(() => ({ ...initialSceneState(), rotY: 0, shiftX: 0 }), []);
  const [, rerender] = useReducer((x: number) => x + 1, 0);
  const exportRef = useRef<ExportFn | null>(null);
  const onReady = useCallback((fn: ExportFn) => {
    exportRef.current = fn;
  }, []);

  return (
    <div className="grid min-h-svh grid-cols-1 bg-studio md:grid-cols-[1fr_320px]">
      <div className="h-[60svh] md:h-svh">
        <Canvas
          frameloop="always"
          dpr={[1, 2]}
          camera={{ fov: 32, position: [5, 2.6, 6] }}
          gl={{ preserveDrawingBuffer: true, alpha: true }}
        >
          <Suspense fallback={null}>
            <Lights quality="high" />
            <GeneratorModel state={state} />
          </Suspense>
          <OrbitControls target={[0, 0.9, 0]} makeDefault />
          <Exporter onReady={onReady} />
        </Canvas>
      </div>
      <aside className="space-y-4 border-l border-ink/10 p-6 text-sm">
        <h1 className="text-xl font-extrabold">/dev/model</h1>
        {SLIDERS.map(({ k, min, max, step }) => (
          <label key={k} className="block">
            <span className="flex justify-between font-semibold">
              {k} <span className="tabular-nums">{state[k].toFixed(2)}</span>
            </span>
            <input
              type="range"
              min={min}
              max={max}
              step={step}
              defaultValue={state[k]}
              className="w-full"
              onChange={(e) => {
                state[k] = e.target.valueAsNumber;
                rerender();
              }}
            />
          </label>
        ))}
        <button
          type="button"
          className="w-full rounded-full bg-ink px-4 py-3 font-semibold text-paper"
          onClick={() => exportRef.current?.()}
        >
          Exporter l’image (repli statique)
        </button>
        <p className="text-ink/60">
          Enregistrer les exports dans public/fallback/ (hero, silence, control, opening, exploded,
          running).webp
        </p>
      </aside>
    </div>
  );
}
