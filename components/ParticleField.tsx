'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useReducedMotion } from 'framer-motion';
import * as THREE from 'three';

const ACCENT = new THREE.Color('#b5ff4d');
const WHITE = new THREE.Color('#e8e6df');

/** Soft radial-gradient sprite, generated once on an offscreen canvas —
 * no network fetch, no Suspense boundary needed. Used as the point
 * material's alphaMap so particles render as soft dots instead of the
 * hard-edged squares WebGL draws by default for unmasked point sprites. */
function useCircleSprite() {
  return useMemo(() => {
    const size = 64;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d')!;
    const gradient = ctx.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2
    );
    gradient.addColorStop(0, 'rgba(255,255,255,1)');
    gradient.addColorStop(0.5, 'rgba(255,255,255,0.55)');
    gradient.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
    const texture = new THREE.CanvasTexture(canvas);
    texture.needsUpdate = true;
    return texture;
  }, []);
}

function Cloud({ count, reduced }: { count: number; reduced: boolean }) {
  const group = useRef<THREE.Group>(null!);
  const points = useRef<THREE.Points>(null!);
  const mouse = useRef({ x: 0, y: 0 });
  const sprite = useCircleSprite();

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      pos[i * 3] = (Math.random() - 0.5) * 26;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 15;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 12;
      // ~16% of particles glow lime; the rest are warm white.
      const c = Math.random() < 0.16 ? ACCENT : WHITE;
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return { positions: pos, colors: col };
  }, [count]);

  useEffect(() => {
    if (reduced) return;
    const onMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [reduced]);

  useFrame((_, delta) => {
    if (reduced) return;
    // Slow constant drift…
    points.current.rotation.y += delta * 0.02;
    points.current.rotation.x += delta * 0.006;
    // …plus gentle parallax toward the pointer.
    const g = group.current;
    g.rotation.y += (mouse.current.x * 0.12 - g.rotation.y) * 0.04;
    g.rotation.x += (mouse.current.y * 0.08 - g.rotation.x) * 0.04;
  });

  return (
    <group ref={group}>
      <points ref={points}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.045}
          vertexColors
          transparent
          opacity={0.75}
          depthWrite={false}
          sizeAttenuation
          alphaMap={sprite}
        />
      </points>
    </group>
  );
}

/**
 * Hero background: floating particle field. 2000 points on desktop,
 * 500 on mobile. Static single frame under prefers-reduced-motion.
 * Loaded with next/dynamic ssr:false — this file never runs on the server.
 */
export default function ParticleField() {
  const reduced = useReducedMotion() ?? false;
  const [count] = useState(() =>
    window.matchMedia('(max-width: 767px)').matches ? 500 : 2000
  );

  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 9], fov: 60 }}
      gl={{ alpha: true, antialias: false, powerPreference: 'high-performance' }}
      frameloop={reduced ? 'demand' : 'always'}
      aria-hidden="true"
    >
      <Cloud count={count} reduced={reduced} />
    </Canvas>
  );
}
