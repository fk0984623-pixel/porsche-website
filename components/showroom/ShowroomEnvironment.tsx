"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Environment as DreiEnv, ContactShadows, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { useConfigurator } from "@/components/configurator/ConfiguratorProvider";
import { ENVIRONMENT_MODES } from "@/lib/configurator";

/**
 * ShowroomEnvironment — HDR-like lighting setup with ambient fill,
 * soft contact shadows, and a high-quality environment map for reflections.
 *
 * Uses drei's `Environment` with preset studio maps for realistic PBR
 * reflections without shipping heavy `.hdr` files.
 */
export default function ShowroomEnvironment() {
  const envRef = useRef<THREE.Group>(null);
  const { config } = useConfigurator();
  const envMode = ENVIRONMENT_MODES[config.environmentMode];

  useFrame((state) => {
    if (!envRef.current) return;
    const t = state.clock.elapsedTime;
    // Subtle environment rotation for living reflections.
    envRef.current.rotation.y = Math.sin(t * 0.15) * 0.25;
  });

  return (
    <group ref={envRef}>
            {/* Dynamic environment based on selected mode */}
      <DreiEnv 
        preset={envMode.preset}
        background={false} 
        blur={envMode.blur} 
      />

      {/* Key light - main illumination */}
      <Lightformer
        position={[5, 5, 5]}
        scale={[10, 1, 1]}
        intensity={2 * envMode.intensity}
        color="#ffffff"
      />

      {/* Fill light - softens shadows */}
      <Lightformer
        position={[-5, 3, -5]}
        scale={[8, 1, 1]}
        intensity={1.5 * envMode.intensity}
        color="#e8dcc8"
      />

      {/* Rim light - highlights car edges */}
      <Lightformer
        position={[0, 5, -8]}
        scale={[12, 1, 1]}
        intensity={1.8 * envMode.intensity}
        color="#ffffff"
      />

      {/* Ambient interior lighting - color based on selection */}
      <ambientLight 
        intensity={0.5} 
        color={envMode.preset === "night" ? "#1a1a2e" : "#ffffff"} 
      />

      {/* Soft contact shadows under the car */}
      <ContactShadows
        position={[0, -1.4, 0]}
        opacity={0.5}
        scale={10}
        blur={2.5}
        far={5}
        resolution={512}
        color="#000000"
      />

      {/* Ground plane to catch shadows */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.4, 0]} receiveShadow>
        <circleGeometry args={[8, 64]} />
        <shadowMaterial opacity={0.3} />
      </mesh>

      {/* Reflective dark floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.39, 0]}>
        <circleGeometry args={[12, 64]} />
        <meshStandardMaterial
          color="#08080a"
          metalness={0.95}
          roughness={0.2}
          envMapIntensity={1.0}
        />
      </mesh>
    </group>
  );
}

