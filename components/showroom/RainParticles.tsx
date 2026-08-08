"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Points, Float32BufferAttribute } from "three";
import { useConfigurator } from "@/components/configurator/ConfiguratorProvider";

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

export default function RainParticles({ count = 1500 }: { count?: number }) {
  const pointsRef = useRef<Points>(null);
  const { config } = useConfigurator();

  const r = useMemo(() => createRng(count * 104729 + 53), [count]);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (r() - 0.5) * 20;
      arr[i * 3 + 1] = r() * 15;
      arr[i * 3 + 2] = (r() - 0.5) * 20;
    }
    return arr;
  }, [count, r]);

  const velocities = useMemo(() => {
    return Array.from({ length: count }, () => ({
      speed: 0.3 + r() * 0.5,
      wind: (r() - 0.5) * 0.02,
    }));
  }, [count, r]);

  useFrame((state) => {
    if (!pointsRef.current || !config.rainEnabled) return;
    
    const t = state.clock.elapsedTime;
    const pos = pointsRef.current.geometry.attributes.position as Float32BufferAttribute;
    
    for (let i = 0; i < count; i++) {
      const idx = i * 3;
      
      // Rain falls down
      pos.array[idx + 1] -= velocities[i].speed;
      
      // Wind effect
      pos.array[idx] += velocities[i].wind + Math.sin(t + i) * 0.002;
      
      // Reset when below ground
      if (pos.array[idx + 1] < -2) {
        pos.array[idx + 1] = 10 + Math.random() * 5;
        pos.array[idx] = (Math.random() - 0.5) * 20;
        pos.array[idx + 2] = (Math.random() - 0.5) * 20;
      }
    }
    
    pos.needsUpdate = true;
  });

  if (!config.rainEnabled) return null;

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#a8c5e8"
        size={0.03}
        sizeAttenuation
        transparent
        opacity={0.6}
        depthWrite={false}
        blending={2}
      />
    </points>
  );
}
