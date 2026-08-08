"use client";

import { useMemo, useEffect, useRef } from "react";
import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { SHOWROOM_CONFIG } from "@/lib/showroom";
import { useConfigurator } from "@/components/configurator/ConfiguratorProvider";
import { BODY_COLORS, EXTERIOR_FINISHES } from "@/lib/configurator";
import { gsap } from "gsap";

/**
 * CarModel - loads the local glTF model when available, otherwise renders a
 * sleek procedural placeholder (a glossy dark form that reads as a vehicle
 * silhouette). This keeps the section functional for demo without any assets,
 * while making model swap trivial.
 */
export default function CarModel() {
  // Only attempt model load when explicitly enabled.
  if (!SHOWROOM_CONFIG.USE_PALLETE && SHOWROOM_CONFIG.MODEL_PATH) {
    return <ModelView />;
  }
  return <PlaceholderCar />;
}

/**
 * Loads and displays the configured glTF model with premium PBR tweaks and real-time customization.
 */
function ModelView() {
  const { scene } = useGLTF(SHOWROOM_CONFIG.MODEL_PATH, true);
  const cloned = useMemo(() => scene.clone(true), [scene]);
  const groupRef = useRef<THREE.Group>(null);
  const bodyMaterialRef = useRef<THREE.MeshStandardMaterial | null>(null);

  const { config } = useConfigurator();

  // Apply transform from config.
  useEffect(() => {
    if (!groupRef.current) return;
    const g = groupRef.current;
    g.scale.setScalar(SHOWROOM_CONFIG.SCALE);
    g.position.set(...SHOWROOM_CONFIG.POSITION);
    g.rotation.set(...SHOWROOM_CONFIG.ROTATION);
  }, []);

  // Premium PBR material tweaks and body color application.
  useEffect(() => {
    cloned.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        const mat = mesh.material as THREE.MeshStandardMaterial;

        if (mesh.name.toLowerCase().includes("body") || mesh.name.toLowerCase().includes("paint")) {
          bodyMaterialRef.current = mat;
        }

        mat.envMapIntensity = 1.4;
        mat.roughness = Math.max(0.05, mat.roughness ?? 0.1);
        mat.metalness = Math.min(1, (mat.metalness ?? 0.5) + 0.3);
      }
    });
  }, [cloned]);

  // Animate body color changes smoothly
  useEffect(() => {
    if (!bodyMaterialRef.current) return;

    const targetColor = new THREE.Color(BODY_COLORS[config.bodyColor].hex);
    const currentColor = bodyMaterialRef.current.color;

    gsap.to(currentColor, {
      r: targetColor.r,
      g: targetColor.g,
      b: targetColor.b,
      duration: 0.8,
      ease: "power2.inOut",
    });
  }, [config.bodyColor]);

  // Animate exterior finish changes
  useEffect(() => {
    if (!bodyMaterialRef.current) return;

    const finishData = EXTERIOR_FINISHES[config.exteriorFinish];

    gsap.to(bodyMaterialRef.current, {
      roughness: finishData.roughness,
      metalness: finishData.metalness,
      duration: 0.6,
      ease: "power2.inOut",
    });
  }, [config.exteriorFinish]);

  // Gentle floating animation with continuous Y-axis rotation.
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      const baseY = SHOWROOM_CONFIG.POSITION[1];
      const floatY = Math.sin(t * 0.4) * 0.04;
      const vibration = config.engineRunning ? Math.sin(t * 50) * 0.003 + Math.cos(t * 75) * 0.002 : 0;

      groupRef.current.position.y = baseY + floatY + vibration;
      groupRef.current.rotation.y = t * 0.5;
    }
  });

  return (
    <group ref={groupRef}>
      <primitive object={cloned} />
    </group>
  );
}

/**
 * Procedural placeholder - a glossy low-poly silhouette that mimics a
 * sports car profile. Used when no local `.glb` is present.
 */
function PlaceholderCar() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (meshRef.current) {
      meshRef.current.position.y = Math.sin(t * 0.4) * 0.06;
    }
  });

  return (
    <mesh ref={meshRef} castShadow receiveShadow>
      <capsuleGeometry args={[1.2, 2.4, 12, 24]} />
      <meshPhysicalMaterial
        color="#0c0c0e"
        metalness={0.9}
        roughness={0.08}
        clearcoat={0.6}
        clearcoatRoughness={0.1}
        envMapIntensity={1.4}
      />
    </mesh>
  );
}