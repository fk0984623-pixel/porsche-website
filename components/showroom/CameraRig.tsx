"use client";

import { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useConfigurator } from "@/components/configurator/ConfiguratorProvider";
import { CAMERA_ANGLES } from "@/lib/configurator";
import { gsap } from "gsap";

type CameraRigProps = {
  autoOrbitSpeed?: number;
  mouseIntensity?: number;
  idleReturnSpeed?: number;
};

export default function CameraRig({
  autoOrbitSpeed = 7,
  mouseIntensity = 0.35,
  idleReturnSpeed = 0.6,
}: CameraRigProps) {
  const groupRef = useRef<THREE.Group>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const smoothedRef = useRef({ x: 0, y: 0 });
  const lastActiveRef = useRef(0);
  const scrollZoomRef = useRef(0);

  const { config } = useConfigurator();
  const targetPosition = useRef(new THREE.Vector3(5, 2, 5));
  const targetLookAt = useRef(new THREE.Vector3(0, 0.5, 0));

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -((e.clientY / window.innerHeight) * 2 - 1);
      mouseRef.current = { x: nx, y: ny };
      lastActiveRef.current = performance.now();
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const maxScroll = window.innerHeight * 1.2;
      const t = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      scrollZoomRef.current = t * 1.8;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Smooth camera angle transitions
  useEffect(() => {
    const angleData = CAMERA_ANGLES[config.cameraAngle];

    gsap.to(targetPosition.current, {
      x: angleData.position[0],
      y: angleData.position[1],
      z: angleData.position[2],
      duration: 1.5,
      ease: "power3.inOut",
    });

    gsap.to(targetLookAt.current, {
      x: angleData.lookAt[0],
      y: angleData.lookAt[1],
      z: angleData.lookAt[2],
      duration: 1.5,
      ease: "power3.inOut",
    });
  }, [config.cameraAngle]);

  const baseRadius = 6;
  const baseHeight = 2;

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    const now = performance.now();
    const idle = now - lastActiveRef.current > 1200;

    const lerpFactor = idle ? 0.05 : 0.08;
    smoothedRef.current = {
      x: smoothedRef.current.x + (mouseRef.current.x - smoothedRef.current.x) * lerpFactor,
      y: smoothedRef.current.y + (mouseRef.current.y - smoothedRef.current.y) * lerpFactor,
    };

    const targetX = smoothedRef.current.x * mouseIntensity;
    const targetY = smoothedRef.current.y * mouseIntensity;

    const angle = t * (autoOrbitSpeed * Math.PI) / 180;
    const radius = baseRadius - scrollZoomRef.current;

    const x = Math.cos(angle) * radius + targetX;
    const z = Math.sin(angle) * radius;
    const y = baseHeight + targetY;

    groupRef.current.position.lerp(
      new THREE.Vector3(x, y, z),
      idle ? idleReturnSpeed * delta * 3 : 1
    );

    const lookTarget = new THREE.Vector3(0, 0.2, 0);
    state.camera.lookAt(lookTarget);
  });

  return (
    <>
      <group ref={groupRef} />
      <CameraInputs />
    </>
  );
}

function CameraInputs() {
  return (
    <mesh visible={false}>
      <planeGeometry args={[20, 20]} />
      <meshBasicMaterial transparent opacity={0} />
    </mesh>
  );
}
