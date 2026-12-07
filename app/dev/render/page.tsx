'use client';

import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import { Canvas, useFrame } from '@react-three/fiber';
import { GeneratorModel } from '@/components/three/GeneratorModel';
import { CameraRig } from '@/components/three/CameraRig';
import { Lights } from '@/components/three/Lights';
import { KEYFRAMES } from '@/components/scroll/useHomeTimeline';
import { initialSceneState, type SceneState } from '@/store/scene';

/** Vues photographiées par scripts/render-model.ts. */
const VIEWS: Record<
  string,
  {
    key: string;
    dark: boolean;
    extra?: Partial<SceneState>;
    og?: { eyebrow: string; title: string };
  }
> = {
  hero: { key: 'hero', dark: false },
  grilles: { key: 'silence', dark: false },
  commande: { key: 'control', dark: false },
  ouvert: { key: 'opening', dark: false },
  eclate: { key: 'exploded', dark: true },
  marche: { key: 'running', dark: true, extra: { fanSpeed: 14 } },
  produit: { key: 'hero', dark: false },
  'og-accueil': {
    key: 'hero',
    dark: true,
    extra: { shiftX: 0.2 },
    og: {
      eyebrow: 'Représentant exclusif Perkins au Togo',
      title: 'L’énergie qui ne s’arrête jamais.',
    },
  },
  'og-energie': {
    key: 'exploded',
    dark: true,
    extra: { shiftX: 0.2, labels: 0 },
    og: { eyebrow: 'Pôle Énergie', title: 'Groupes électrogènes Perkins.' },
  },
};

function buildState(view: string): SceneState {
  const v = VIEWS[view] ?? VIEWS.hero!;
  const s = initialSceneState();
  const k = KEYFRAMES[v.key] ?? {};
  const { camPos, camTarget, ...flat } = k;
  Object.assign(s, flat, { shiftX: 0, shiftY: 0, scale: 1 }, v.extra ?? {});
  if (camPos) s.camPos = { x: camPos[0], y: camPos[1], z: camPos[2] };
  if (camTarget) s.camTarget = { x: camTarget[0], y: camTarget[1], z: camTarget[2] };
  return s;
}

function ReadySignal() {
  const frames = useRef(0);
  useFrame(() => {
    frames.current++;
    if (frames.current === 30)
      (window as unknown as { __renderReady?: boolean }).__renderReady = true;
  });
  return null;
}

export default function RenderPage() {
  const [view, setView] = useState<string | null>(null);
  useEffect(() => setView(new URLSearchParams(window.location.search).get('view') ?? 'hero'), []);
  const state = useMemo(() => (view ? buildState(view) : null), [view]);
  if (!view || !state) return null;
  const v = VIEWS[view] ?? VIEWS.hero!;

  return (
    <div className={`fixed inset-0 z-[200] ${v.dark ? 'bg-luxe' : 'bg-studio'}`}>
      {v.og && (
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(circle_at_75%_45%,rgba(229,138,43,0.28),transparent_60%)]"
        />
      )}
      <Canvas
        frameloop="always"
        dpr={1}
        camera={{ fov: 32, near: 0.1, far: 60 }}
        gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true }}
      >
        <Suspense fallback={null}>
          <Lights quality="high" />
          <GeneratorModel state={state} reducedMotion />
          <CameraRig state={state} />
          <ReadySignal />
        </Suspense>
      </Canvas>
      {v.og && (
        <div className="pointer-events-none absolute inset-y-0 left-0 flex w-[52%] flex-col justify-center pl-16 text-paper">
          <div className="inline-block self-start rounded-xl bg-white px-4 py-3">
            <Image
              src="/brand/logo-first-motors.png"
              alt=""
              width={198}
              height={80}
              className="h-16 w-auto"
            />
          </div>
          <p className="mt-6 text-sm font-semibold uppercase tracking-[0.25em] text-gold">
            {v.og.eyebrow}
          </p>
          <p className="mt-4 text-[64px] font-extrabold leading-[0.95] tracking-tight">
            <span className="text-gold-gradient">{v.og.title}</span>
          </p>
          <p className="mt-6 text-lg text-paper/75">First Motors · Lomé</p>
        </div>
      )}
    </div>
  );
}
