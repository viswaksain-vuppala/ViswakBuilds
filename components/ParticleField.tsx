'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot, extend, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

// Register only the objects in this scene. Fiber's general-purpose Canvas
// registers the entire Three.js namespace and installs raycasting events.
extend({
  Group: THREE.Group,
  Points: THREE.Points,
  BufferGeometry: THREE.BufferGeometry,
  BufferAttribute: THREE.BufferAttribute,
  PointsMaterial: THREE.PointsMaterial,
});

const MAX_POINTS = 2000;
// Resolution changes first. At the floor, trim the tail of the same buffer.
const resolution = [1, 0.83, 0.68, 0.55, 0.55, 0.55];
const density = [1, 1, 1, 1, 0.82, 0.65];

function makeCloud() {
  const positions = new Float32Array(MAX_POINTS * 3);
  const colors = new Float32Array(MAX_POINTS * 3);
  const lime = new THREE.Color('#b5ff4d');
  const white = new THREE.Color('#e8e6df');
  // Seeded, uniformly scattered prefixes keep the field stable on resize.
  let seed = 13579;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < positions.length; i += 3) {
    positions[i] = (random() - 0.5) * 26;
    positions[i + 1] = (random() - 0.5) * 15;
    positions[i + 2] = (random() - 0.5) * 12;
    (random() < 0.16 ? lime : white).toArray(colors, i);
  }
  return { positions, colors };
}

function makeSprite() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 64;
  const ctx = canvas.getContext('2d')!;
  const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  gradient.addColorStop(0, '#fff');
  gradient.addColorStop(0.55, '#ffffffbb');
  gradient.addColorStop(1, '#ffffff00');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(canvas);
}

// Only sample consecutive active frames. Average over a rolling window,
// then require sustained pressure or a longer period of spare capacity.
function frameMonitor() {
  let average = 0,
    slow = 0,
    fast = 0;
  return {
    reset() {
      average = slow = fast = 0;
    },
    sample(seconds: number, level: number) {
      const dt = Math.min(seconds, 0.12);
      average = average ? average + (dt - average) * (1 - Math.exp(-dt / 0.55)) : dt;
      slow = average > 0.024 ? slow + dt : 0;
      fast = average < 0.0185 ? fast + dt : 0;
      if (slow > 2 && level < resolution.length - 1) return level + 1;
      if (fast > 7 && level > 0) return level - 1;
      return level;
    },
  };
}

const pixelRatio = (level: number) => Math.min(window.devicePixelRatio, 1.75) * resolution[level];

function Cloud() {
  const [level, adjust] = useState(0);
  const setDpr = useThree((state) => state.setDpr);
  const group = useRef<THREE.Group>(null!);
  const points = useRef<THREE.Points>(null!);
  const { positions, colors } = useMemo(makeCloud, []);
  const map = useMemo(makeSprite, []);
  const monitor = useMemo(frameMonitor, []);
  const canvas = useThree((state) => state.gl.domElement);
  const invalidate = useThree((state) => state.invalidate);
  const width = useThree((state) => state.size.width);
  const activity = useRef({ visible: false, reduced: false, resumed: true, x: 0, y: 0 });

  useEffect(() => () => map.dispose(), [map]);

  useEffect(() => {
    setDpr(pixelRatio(level));
    const base = THREE.MathUtils.clamp(500 + (width - 480) * 2, 500, MAX_POINTS);
    points.current.geometry.setDrawRange(0, Math.round(base * density[level]));
    monitor.reset();
    invalidate();
  }, [level, width, setDpr, invalidate, monitor]);

  useEffect(() => {
    const state = activity.current;
    const hero = canvas.closest('section')!;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let inView = false;
    let lost = false;
    function move(e: PointerEvent) {
      state.x = (e.clientX / innerWidth) * 2 - 1;
      state.y = (e.clientY / innerHeight) * 2 - 1;
    }
    function sync() {
      state.visible = inView && !document.hidden && !lost;
      state.reduced = reduced.matches;
      state.resumed = true;
      monitor.reset();
      hero.removeEventListener('pointermove', move);
      if (state.visible) {
        if (!state.reduced) hero.addEventListener('pointermove', move, { passive: true });
        invalidate();
      }
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.intersectionRatio >= 0.001;
        sync();
      },
      {
        // At a Projects anchor the last strip of the hero is behind the header.
        rootMargin: '-' + (document.querySelector('header')?.offsetHeight ?? 0) + 'px 0px 0px',
        threshold: 0.001,
      }
    );
    observer.observe(hero);
    function onLoss(e: Event) {
      e.preventDefault();
      lost = true;
      hero.classList.remove('field-ready');
      sync();
    }
    function onRestore() {
      lost = false;
      sync();
    }
    canvas.addEventListener('webglcontextlost', onLoss);
    canvas.addEventListener('webglcontextrestored', onRestore);
    document.addEventListener('visibilitychange', sync);
    reduced.addEventListener('change', sync);
    return () => {
      observer.disconnect();
      hero.classList.remove('field-ready');
      hero.removeEventListener('pointermove', move);
      canvas.removeEventListener('webglcontextlost', onLoss);
      canvas.removeEventListener('webglcontextrestored', onRestore);
      document.removeEventListener('visibilitychange', sync);
      reduced.removeEventListener('change', sync);
    };
  }, [canvas, invalidate, monitor]);

  // Positive priority takes over the single Fiber loop, including the final
  // already-queued frame after a visibility or context change.
  useFrame(({ gl, scene, camera }, delta) => {
    const state = activity.current;
    if (!state.visible) return;
    if (state.resumed) {
      state.resumed = false;
      delta = 0;
      canvas.closest('section')?.classList.add('field-ready');
    }
    if (!state.reduced) {
      const dt = Math.min(delta, 0.05);
      const ease = 1 - Math.exp(-2.45 * dt);
      points.current.rotation.y += dt * 0.02;
      points.current.rotation.x += dt * 0.006;
      const rotation = group.current.rotation;
      rotation.y += (state.x * 0.12 - rotation.y) * ease;
      rotation.x += (state.y * 0.08 - rotation.x) * ease;
      const next = monitor.sample(delta, level);
      if (next !== level) {
        monitor.reset();
        adjust(next);
      }
      invalidate();
    }
    gl.render(scene, camera);
  }, 1);

  return (
    <group ref={group}>
      <points ref={points}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.052}
          vertexColors
          transparent
          opacity={0.8}
          depthWrite={false}
          sizeAttenuation
          map={map}
        />
      </points>
    </group>
  );
}

export default function ParticleField() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    let root: ReturnType<typeof createRoot> | undefined;
    let renderer: THREE.WebGLRenderer | undefined;
    let resize: ((width: number, height: number) => void) | undefined;
    const observer = new ResizeObserver(([{ contentRect }]) => {
      const { width, height } = contentRect;
      if (!width || !height) return;
      if (resize) {
        resize(width, height);
      } else {
        // Request the real context once. A null result leaves the CSS sky
        // visible without constructing a renderer or throwing into React.
        const context = canvas.getContext('webgl2', {
          alpha: true,
          antialias: false,
          depth: false,
        });
        if (!context) {
          observer.disconnect();
          return;
        }
        try {
          renderer = new THREE.WebGLRenderer({ canvas, context });
        } catch {
          // Some drivers expose a context but cannot initialize Three.
          observer.disconnect();
          return;
        }
        root = createRoot(canvas);
        root.configure({
          gl: renderer,
          dpr: pixelRatio(0),
          camera: { position: [0, 0, 9], fov: 60 },
          frameloop: 'demand',
          size: { width, height, top: 0, left: 0, updateStyle: false },
        });
        const store = root.render(<Cloud />);
        resize = (w, h) => store.getState().setSize(w, h, false);
      }
    });
    observer.observe(canvas);
    return () => {
      observer.disconnect();
      root?.unmount();
      renderer?.dispose();
    };
  }, []);
  return <canvas ref={ref} className="block h-full w-full" aria-hidden="true" />;
}
