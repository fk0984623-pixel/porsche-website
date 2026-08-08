"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Points, Float32BufferAttribute } from "three";

type Particle = {
  x: number;
  y: number;
  z: number;
  speed: number;
  amplitude: number;
  phase: number;
};

/** Deterministic PRNG for pure memoized computations. */
function createRng(seed: number) {
  let s = seed >>> 0;
  return function () {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), 1 | t);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Floating golden particles that drift slowly around the showroom.
 * Uses additive blending for soft glowing dots.
 */
export default function ShowroomParticles({ count = 120 }: { count?: number }) {
  const pointsRef = useRef<Points>(null);

  const r = useMemo(() => createRng(count * 7919 + 13), [count]);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (r() - 0.5) * 10;
      arr[i * 3 + 1] = r() * 4 - 1;
      arr[i * 3 + 2] = (r() - 0.5) * 10;
    }
    return arr;
  }, [count, r]);

  const data = useMemo<Particle[]>(() => {
    return Array.from({ length: count }, () => ({
      x: (r() - 0.5) * 10,
      y: r() * 4 - 1,
      z: (r() - 0.5) * 10,
      speed: 0.08 + r() * 0.22,
      amplitude: 0.3 + r() * 1.2,
      phase: r() * Math.PI * 2,
    }));
  }, [count, r]);

  const sizes = useMemo(() => {
    const arr = new Float32Array(count);
    for (let i = 0; i < count; i++) arr[i] = r() * 3 + 1.5;
    return arr;
  }, [count, r]);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const t = state.clock.elapsedTime;
    const pos = pointsRef.current.geometry.attributes.position as Float32BufferAttribute;
    for (let i = 0; i < count; i++) {
      const p = data[i];
      const idx = i * 3;
      pos.array[idx + 1] = p.y + Math.sin(t * p.speed + p.phase) * p.amplitude;
    }
    pos.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-size" args={[sizes, 1]} />
      </bufferGeometry>
      <pointsMaterial
        color="#c9a86a"
        size={0.04}
        sizeAttenuation
        transparent
        opacity={0.55}
        depthWrite={false}
        blending={2}
      />
    </points>
  );
}

