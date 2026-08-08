"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import CarModel from "@/components/showroom/CarModel";
import ShowroomEnvironment from "@/components/showroom/ShowroomEnvironment";
import ShowroomParticles from "@/components/showroom/ShowroomParticles";
import RainParticles from "@/components/showroom/RainParticles";
import CameraRig from "@/components/showroom/CameraRig";

/**
 * The complete 3D scene for the automotive showroom.
 *
 * Dropping in a real model:
 * 1. Place your `.glb` / `.gltf` into `public/models/`
 * 2. Update `MODEL_PATH` in `lib/showroom.ts`
 * 3. (Optional) Adjust scale/position in `CarModel.tsx`'s `ModelView`
 */
export default function ShowroomScene() {
  return (
    <div className="absolute inset-0">
      <Canvas
        dpr={[1, 2]}
        gl={{ 
          antialias: true, 
          preserveDrawingBuffer: false,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.2,
        }}
        camera={{ fov: 42, near: 0.1, far: 60 }}
        onCreated={({ gl }) => {
          gl.shadowMap.enabled = true;
          gl.shadowMap.type = THREE.PCFSoftShadowMap;
        }}
      >
        <color attach="background" args={["#050507"]} />
        <fog attach="fog" args={["#050507", 8, 22]} />

        <Suspense fallback={null}>
          <ShowroomEnvironment />
          <CameraRig autoOrbitSpeed={7} mouseIntensity={0.4} idleReturnSpeed={0.5} />
          <CarModel />
          <ShowroomParticles count={100} />
          <RainParticles count={1500} />
        </Suspense>
      </Canvas>
    </div>
  );
}


