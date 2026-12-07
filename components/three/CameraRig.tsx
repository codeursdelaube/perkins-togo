'use client';

import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import type { SceneState } from '@/store/scene';

const MOBILE = 768;
const target = new THREE.Vector3();
const pos = new THREE.Vector3();

/** Applique camPos / camTarget et décale le modèle à l'écran (texte à gauche, modèle à droite). */
export function CameraRig({ state }: { state: SceneState }) {
  const { size } = useThree();

  useFrame(({ camera }) => {
    const cam = camera as THREE.PerspectiveCamera;
    const mobile = size.width < MOBILE;
    const aspect = size.width / size.height;
    target.set(state.camTarget.x, state.camTarget.y, state.camTarget.z);
    pos.set(state.camPos.x, state.camPos.y, state.camPos.z);
    // Écran étroit : on recule pour garder le cadrage
    if (aspect < 1.2) {
      // la vue éclatée est plus large : on recule davantage
      const k = mobile
        ? Math.min(2.6, (1.2 / aspect) * 1.15) + 0.6 * state.explode
        : Math.min(1.9, 1.2 / aspect);
      pos.sub(target).multiplyScalar(k).add(target);
    }
    cam.position.copy(pos);
    cam.lookAt(target);

    const w = size.width;
    const h = size.height;
    // Sur mobile, le modèle passe en haut et le texte en dessous
    const ox = mobile ? 0 : -state.shiftX * w;
    const oy = (mobile ? 0.22 * h * (1 - Math.min(1, state.shiftY)) : 0) - state.shiftY * h;
    cam.setViewOffset(w, h, ox, oy, w, h);
    cam.updateProjectionMatrix();
  });

  return null;
}
