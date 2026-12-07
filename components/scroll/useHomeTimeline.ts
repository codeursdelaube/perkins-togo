'use client';

import { useEffect, useState, type RefObject } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { homeSceneState, initialSceneState, useSceneStore, type SceneState } from '@/store/scene';

gsap.registerPlugin(ScrollTrigger, useGSAP);

type Partial3 = Partial<Omit<SceneState, 'camPos' | 'camTarget'>> & {
  camPos?: [number, number, number];
  camTarget?: [number, number, number];
};

const STUDIO = '#F4F3EF';
const LUXE = '#0B0B0C';

/** État final de chaque section (sert aussi en mode mouvement réduit). */
export const KEYFRAMES: Record<string, Partial3> = {
  hero: {},
  silence: { rotY: 0, camPos: [-4.4, 1.7, 3.9], camTarget: [-0.3, 0.85, 0], shiftX: 0.24 },
  control: {
    rotY: 0,
    camPos: [-0.5, 1.3, 2.1],
    camTarget: [-0.85, 1.15, 0.55],
    screenOn: 1,
    shiftX: 0.18,
  },
  opening: {
    rotY: -0.3,
    camPos: [3.6, 2.6, 4.6],
    camTarget: [0, 0.95, 0],
    door: 1,
    roof: 1,
    shiftX: 0.2,
  },
  exploded: {
    rotY: -0.3 + (Math.PI * 2) / 3,
    camPos: [5.6, 3.3, 6.6],
    camTarget: [0, 1.1, 0],
    explode: 1,
    dim: 1,
    highlight: 1,
    labels: 1,
    shiftX: 0,
  },
  running: {
    rotY: 0,
    camPos: [5.4, 1.5, 2.2],
    camTarget: [0, 0.85, 0],
    explode: 0,
    dim: 0,
    highlight: 0,
    labels: 0,
    door: 0,
    roof: 0,
    fanSpeed: 14,
    screenOn: 1,
    shiftX: 0.2,
  },
  buysafe: {
    rotY: -0.6,
    camPos: [4.2, 2.3, 5.4],
    camTarget: [0, 0.75, 0],
    scale: 0.5,
    shiftX: 0.36,
    shiftY: 0.24,
  },
  poles: { shiftY: 1.3, fanSpeed: 0 },
  contact: {
    rotY: 0,
    camPos: [0, 1.5, 6.4],
    camTarget: [0, 0.8, 0],
    scale: 0.75,
    shiftX: 0.25,
    shiftY: 0,
    fanSpeed: 0,
    screenOn: 0,
  },
};

const BG: Record<string, string> = { exploded: LUXE, running: LUXE, buysafe: LUXE, poles: STUDIO };

function resetState() {
  const init = initialSceneState();
  const { camPos, camTarget, ...rest } = init;
  Object.assign(homeSceneState, rest);
  Object.assign(homeSceneState.camPos, camPos);
  Object.assign(homeSceneState.camTarget, camTarget);
}

function splitVars(k: Partial3) {
  const { camPos, camTarget, ...flat } = k;
  const cp = camPos && { x: camPos[0], y: camPos[1], z: camPos[2] };
  const ct = camTarget && { x: camTarget[0], y: camTarget[1], z: camTarget[2] };
  return { flat, cp, ct };
}

/**
 * Timeline maîtresse de l'accueil (scrub: 1) : anime uniquement homeSceneState et le fond.
 * Les durées sont en pixels de défilement : position = scrollY dans le conteneur.
 */
export function useHomeTimeline(
  container: RefObject<HTMLElement | null>,
  bg: RefObject<HTMLElement | null>,
) {
  const reducedMotion = useSceneStore((s) => s.reducedMotion);
  const [layoutKey, setLayoutKey] = useState(0);

  // Reconstruire la timeline quand la mise en page change (redimensionnement)
  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    let lastW = window.innerWidth;
    const onResize = () => {
      if (window.innerWidth === lastW) return; // ignore la barre d'adresse mobile
      lastW = window.innerWidth;
      clearTimeout(t);
      t = setTimeout(() => setLayoutKey((k) => k + 1), 200);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useGSAP(
    () => {
      const root = container.current;
      const bgEl = bg.current;
      if (!root || !bgEl) return;
      const store = useSceneStore.getState();
      const invalidate = () => useSceneStore.getState().invalidate();
      resetState();
      gsap.set(bgEl, { backgroundColor: STUDIO });

      const sections = Array.from(root.querySelectorAll<HTMLElement>('[data-section]'));

      // Section active (rotation idle du hero, repli statique)
      sections.forEach((el) => {
        ScrollTrigger.create({
          trigger: el,
          start: 'top 55%',
          end: 'bottom 55%',
          onToggle: (self) => self.isActive && store.setActiveSection(el.dataset.section!),
        });
      });

      const syncRunning = () => {
        const running = homeSceneState.fanSpeed > 0.01;
        if (useSceneStore.getState().isRunning !== running)
          useSceneStore.getState().setRunning(running);
        invalidate();
      };

      if (reducedMotion) {
        // Pas de scrub : chaque section affiche son état final fixe
        let acc: Partial3 = {};
        let prevColor = STUDIO;
        sections.forEach((el) => {
          const id = el.dataset.section!;
          acc = { ...acc, ...KEYFRAMES[id] };
          const snapshot = { ...acc };
          const color = BG[id] ?? prevColor;
          const before = prevColor;
          prevColor = color;
          const apply = () => {
            resetState();
            const { flat, cp, ct } = splitVars(snapshot);
            gsap.set(homeSceneState, flat);
            if (cp) gsap.set(homeSceneState.camPos, cp);
            if (ct) gsap.set(homeSceneState.camTarget, ct);
            syncRunning();
          };
          ScrollTrigger.create({
            trigger: el,
            start: 'top 60%',
            end: 'bottom 60%',
            onEnter: () => {
              apply();
              gsap.set(bgEl, { backgroundColor: color });
            },
            onEnterBack: () => {
              apply();
              gsap.set(bgEl, { backgroundColor: color });
            },
            onLeaveBack: () => gsap.set(bgEl, { backgroundColor: before }),
          });
        });
        return;
      }

      const vh = window.innerHeight;
      const rootTop = root.getBoundingClientRect().top + window.scrollY;
      const top = (id: string) => {
        const el = root.querySelector<HTMLElement>(`[data-section="${id}"]`);
        return el ? el.getBoundingClientRect().top + window.scrollY - rootTop : 0;
      };
      const total = Math.max(1, root.scrollHeight - vh);

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        onUpdate: syncRunning,
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1,
          invalidateOnRefresh: false,
        },
      });

      /** Tween vers l'état d'une section, entre `from` et `to` (en vh, relatif au haut de la section). */
      const to = (k: Partial3, at: number, from: number, until: number, ease = 'power1.inOut') => {
        const pos = Math.max(0, at + from * vh);
        const dur = Math.max(1, (until - from) * vh);
        const { flat, cp, ct } = splitVars(k);
        if (Object.keys(flat).length) tl.to(homeSceneState, { ...flat, duration: dur, ease }, pos);
        if (cp) tl.to(homeSceneState.camPos, { ...cp, duration: dur, ease }, pos);
        if (ct) tl.to(homeSceneState.camTarget, { ...ct, duration: dur, ease }, pos);
      };
      const bgTo = (color: string, at: number, from: number, until: number) =>
        tl.to(
          bgEl,
          { backgroundColor: color, duration: (until - from) * vh },
          Math.max(0, at + from * vh),
        );

      const K = KEYFRAMES;
      to(K.silence!, top('silence'), -0.9, -0.05);
      to(K.control!, top('control'), -0.9, -0.05);

      // Ouverture : la porte, puis le toit
      const tOpen = top('opening');
      const { door, roof, ...openRest } = K.opening!;
      to(openRest, tOpen, -0.9, -0.1);
      to({ door }, tOpen, -0.6, -0.1);
      to({ roof }, tOpen, -0.2, 0.3);

      // Démontage : section de 350vh, contenu « sticky » (pin sans saut)
      const tEx = top('exploded');
      const { rotY: exRot, explode, dim, highlight, labels, ...exCam } = K.exploded!;
      to(exCam, tEx, -0.6, 0.4);
      bgTo(LUXE, tEx, 0.2, 1.6);
      to({ explode, dim, highlight }, tEx, 0, 1.4, 'power2.inOut');
      to({ rotY: exRot }, tEx, 0, 2.4, 'none');
      to({ labels }, tEx, 1.2, 1.6);
      to({ labels: 0 }, tEx, 2.3, 2.5);

      // En marche : remontage, puis démarrage
      const tRun = top('running');
      const { fanSpeed, ...runRest } = K.running!;
      to(runRest, tRun, -0.95, -0.15, 'power2.inOut');
      to({ fanSpeed }, tRun, -0.2, 0.3, 'power1.in');

      to(K.buysafe!, top('buysafe'), -0.9, -0.1);

      const tPoles = top('poles');
      to(K.poles!, tPoles, -0.9, -0.2, 'power1.in');
      bgTo(STUDIO, tPoles, -0.5, 0);

      to(K.contact!, top('contact'), -1, -0.1, 'power2.out');

      tl.set({}, {}, total); // fixe la longueur : 1 unité = 1 px de défilement
      ScrollTrigger.refresh();
    },
    { scope: container, dependencies: [reducedMotion, layoutKey], revertOnUpdate: true },
  );
}
