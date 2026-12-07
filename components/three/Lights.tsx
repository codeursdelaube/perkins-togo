'use client';

import { ContactShadows, Environment, Lightformer } from '@react-three/drei';
import type { Quality } from '@/store/scene';

/** Plateau studio : éclairage procédural (aucun HDR externe). */
export function Lights({ quality }: { quality: Quality }) {
  const high = quality === 'high';
  return (
    <>
      <hemisphereLight args={['#ffffff', '#b9b2a6', 0.9]} />
      <directionalLight position={[4, 6, 5]} intensity={1.6} />
      <directionalLight position={[-5, 3, -2]} intensity={0.5} color="#F2B861" />
      {high && (
        <Environment resolution={256} frames={1}>
          <Lightformer
            form="rect"
            intensity={2}
            position={[0, 5, 0]}
            rotation-x={Math.PI / 2}
            scale={[8, 8, 1]}
          />
          <Lightformer
            form="rect"
            intensity={1.2}
            position={[-5, 1.5, 2]}
            rotation-y={Math.PI / 2}
            scale={[6, 2, 1]}
          />
          <Lightformer
            form="rect"
            intensity={0.8}
            color="#F2B861"
            position={[5, 1.5, -2]}
            rotation-y={-Math.PI / 2}
            scale={[6, 2, 1]}
          />
        </Environment>
      )}
      <ContactShadows
        position={[0, 0.001, 0]}
        opacity={0.45}
        scale={7}
        blur={2.4}
        far={3}
        resolution={high ? 512 : 256}
        frames={high ? Infinity : 1}
      />
    </>
  );
}
