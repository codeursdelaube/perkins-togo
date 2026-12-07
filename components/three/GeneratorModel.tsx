'use client';

import { Fragment, useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame, createPortal } from '@react-three/fiber';
import { Html, useGLTF, useTexture } from '@react-three/drei';
import type { SceneState } from '@/store/scene';
import { company } from '@/content/company';

export const MODEL_URL = '/models/generator.glb';
const LOGO_URL = company.perkinsLogoAuthorized
  ? '/brand/perkins-logo.png'
  : '/brand/logo-first-motors.png';

/** Ordre de démontage : le premier part en premier. */
const ORDER = [
  'Roof',
  'Canopy_Side_Left',
  'Canopy_Side_Right',
  'Canopy_Back',
  'Canopy_Front_Frame',
  'Canopy_Front_Control',
  'Door_Service',
  'Radiator',
  'Fan',
  'Alternator',
  'Engine',
  'Battery',
  'Base',
];
/** Pièces qui restent opaques et mises en valeur pendant le démontage. */
const HERO_PARTS = new Set(['Engine', 'Alternator']);
const DIM_OPACITY = 0.35;
const ROOF_LIFT = 0.45;
const GOLD = new THREE.Color('#E58A2B');

const LABELS: { node: string; text: string }[] = [
  { node: 'Engine', text: 'Moteur diesel Perkins' },
  { node: 'Alternator', text: 'Alternateur' },
  { node: 'Radiator', text: 'Radiateur & ventilateur' },
  { node: 'Canopy_Front_Control', text: 'Tableau de commande' },
  { node: 'Base', text: 'Châssis & réservoir' },
];

interface Props {
  state: SceneState;
  /** Rotation lente automatique (hero). */
  idle?: boolean;
  reducedMotion?: boolean;
  showLabels?: boolean;
}

function makeScreenTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 128;
  const tex = new THREE.CanvasTexture(c);
  tex.flipY = false;
  tex.colorSpace = THREE.SRGBColorSpace;
  const draw = (running: boolean) => {
    const g = c.getContext('2d')!;
    g.fillStyle = '#04140a';
    g.fillRect(0, 0, 256, 128);
    g.fillStyle = '#7CFFA4';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = 'bold 30px monospace';
    g.fillText(running ? '50 Hz · 400 V' : 'PRÊT', 128, 52);
    g.font = '16px monospace';
    g.fillText(running ? 'EN MARCHE' : 'FIRST MOTORS', 128, 92);
    tex.needsUpdate = true;
  };
  draw(false);
  return { tex, draw };
}

export function GeneratorModel({
  state,
  idle = false,
  reducedMotion = false,
  showLabels = true,
}: Props) {
  const { scene } = useGLTF(MODEL_URL);
  const logo = useTexture(LOGO_URL);
  const outer = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Group>(null);
  const labelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const screenRunning = useRef<boolean | null>(null);

  const rig = useMemo(() => {
    const root = scene.clone(true);
    const set = root.getObjectByName('GeneratorSet');
    if (!set) throw new Error('Nœud GeneratorSet introuvable dans le modèle');
    const groups = set.children.slice();
    root.updateMatrixWorld(true);

    const dimMats: THREE.MeshStandardMaterial[] = [];
    const heroMats: THREE.MeshStandardMaterial[] = [];
    let screenMat: THREE.MeshStandardMaterial | null = null;
    let logoMat: THREE.MeshStandardMaterial | null = null;
    const anchors = new Map<string, THREE.Vector3>();

    groups.forEach((g) => {
      g.userData.base = g.position.clone();
      g.userData.order = Math.max(0, ORDER.indexOf(g.name));
      const box = new THREE.Box3().setFromObject(g);
      // ancre d'étiquette : dessus de la pièce, en coordonnées locales du groupe
      const top = new THREE.Vector3(
        (box.min.x + box.max.x) / 2,
        box.max.y + 0.12,
        (box.min.z + box.max.z) / 2,
      );
      anchors.set(g.name, g.worldToLocal(top.clone()));

      // un matériau cloné par groupe : on peut les estomper indépendamment
      const cache = new Map<THREE.Material, THREE.MeshStandardMaterial>();
      g.traverse((o) => {
        const mesh = o as THREE.Mesh;
        if (!mesh.isMesh) return;
        mesh.castShadow = true;
        const src = mesh.material as THREE.MeshStandardMaterial;
        let m = cache.get(src);
        if (!m) {
          m = src.clone();
          cache.set(src, m);
          if (m.name === 'Controller_Screen') screenMat = m;
          else if (m.name === 'Logo_Placeholder') logoMat = m;
          if (HERO_PARTS.has(g.name)) heroMats.push(m);
          else dimMats.push(m);
          m.userData.baseTransparent = m.transparent;
          m.userData.baseOpacity = m.opacity;
        }
        mesh.material = m;
      });
    });

    return {
      root,
      groups,
      door: set.getObjectByName('Door_Service') ?? null,
      fan: set.getObjectByName('Fan') ?? null,
      roof: set.getObjectByName('Roof') ?? null,
      dimMats,
      heroMats,
      screenMat: screenMat as THREE.MeshStandardMaterial | null,
      logoMat: logoMat as THREE.MeshStandardMaterial | null,
      anchors,
    };
  }, [scene]);

  // Écran du contrôleur : texture dessinée (« 50 Hz · 400 V »)
  const screen = useMemo(() => (typeof document === 'undefined' ? null : makeScreenTexture()), []);
  useEffect(() => {
    const m = rig.screenMat;
    if (!m || !screen) return;
    m.map = screen.tex;
    m.emissiveMap = screen.tex;
    m.emissive = new THREE.Color('#ffffff');
    m.needsUpdate = true;
    return () => screen.tex.dispose();
  }, [rig, screen]);

  // Logo : First Motors par défaut, Perkins si autorisé
  useEffect(() => {
    const m = rig.logoMat;
    if (!m) return;
    // l'UV du placeholder attend une image non retournée (vérifié sur /dev/model)
    logo.flipY = false;
    logo.needsUpdate = true;
    logo.colorSpace = THREE.SRGBColorSpace;
    m.map = logo;
    m.color.set('#ffffff');
    m.needsUpdate = true;
  }, [rig, logo]);

  useFrame(({ clock }, delta) => {
    const s = state;
    if (outer.current) {
      const sway = idle && !reducedMotion ? Math.sin(clock.elapsedTime * 0.3) * 0.18 : 0;
      outer.current.rotation.y = s.rotY + sway;
      outer.current.scale.setScalar(s.scale);
    }

    // Démontage, avec un décalage par groupe
    for (const g of rig.groups) {
      const e = g.userData.explode as [number, number, number] | undefined;
      const base = g.userData.base as THREE.Vector3;
      if (!e) continue;
      const k = THREE.MathUtils.smoothstep(s.explode * 1.6 - g.userData.order * 0.05, 0, 1);
      g.position.set(base.x + e[0] * k, base.y + e[1] * k, base.z + e[2] * k);
    }
    if (rig.roof) rig.roof.position.y += s.roof * ROOF_LIFT;
    if (rig.door) rig.door.rotation.y = s.door * (rig.door.userData.openAngle ?? 1.75);
    if (rig.fan) rig.fan.rotation.x += delta * s.fanSpeed;

    // Vibration en marche
    if (inner.current) {
      const v = !reducedMotion && s.fanSpeed > 0.5 ? 0.0025 * Math.min(1, s.fanSpeed / 10) : 0;
      const t = clock.elapsedTime * 60;
      inner.current.position.set(
        Math.sin(t * 1.3) * v,
        Math.abs(Math.sin(t)) * v,
        Math.cos(t * 1.7) * v,
      );
    }

    // Estompage des pièces non mises en valeur
    const op = 1 - (1 - DIM_OPACITY) * s.dim;
    const transparent = op < 0.999;
    for (const m of rig.dimMats) {
      if (m.transparent !== (transparent || m.userData.baseTransparent)) {
        m.transparent = transparent || m.userData.baseTransparent;
        m.needsUpdate = true;
      }
      m.opacity = m.userData.baseOpacity * op;
      m.depthWrite = !transparent;
    }
    for (const m of rig.heroMats) {
      if (m === rig.screenMat) continue;
      m.emissive.copy(GOLD).multiplyScalar(0.18 * s.highlight);
    }

    // Écran
    if (rig.screenMat && screen) {
      rig.screenMat.emissiveIntensity = 0.05 + s.screenOn * 1.4;
      const running = s.fanSpeed > 0.5;
      if (screenRunning.current !== running) {
        screenRunning.current = running;
        screen.draw(running);
      }
    }

    // Étiquettes (opacité pilotée par l'état)
    labelRefs.current.forEach((el) => {
      if (!el) return;
      el.style.opacity = String(s.labels);
      el.style.visibility = s.labels > 0.02 ? 'visible' : 'hidden';
    });
  });

  return (
    <group ref={outer}>
      <group ref={inner}>
        <primitive object={rig.root} />
      </group>
      {showLabels &&
        LABELS.map((l, i) => {
          const target = rig.groups.find((g) => g.name === l.node);
          const anchor = rig.anchors.get(l.node);
          if (!target || !anchor) return null;
          // Étiquettes HTML projetées 3D → 2D (jamais de texte dans le canvas).
          // occlude désactivé : les étiquettes ne s'affichent qu'en vue éclatée, où les
          // pièces sont écartées ; le raycast d'occlusion les faisait clignoter sur le toit.
          return (
            <Fragment key={l.node}>
              {createPortal(
                <Html position={anchor} center zIndexRange={[20, 0]}>
                  <div
                    ref={(el) => {
                      labelRefs.current[i] = el;
                    }}
                    className="part-label"
                    style={{ opacity: 0, visibility: 'hidden' }}
                  >
                    {l.text}
                  </div>
                </Html>,
                target,
              )}
            </Fragment>
          );
        })}
    </group>
  );
}

useGLTF.preload(MODEL_URL);
