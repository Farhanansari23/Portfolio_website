"use client";

import { useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Float, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { useTheme } from "@/components/theme-provider";
import { getScenePalette } from "@/lib/scene-colors";

function PhoneMockup({ palette }: { palette: ReturnType<typeof getScenePalette> }) {
  const group = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const { pointer } = useThree();
  const spinBoost = useRef(0);

  useFrame((state, delta) => {
    if (!group.current) return;
    const speed = hovered ? 2.2 : 1.4;
    group.current.rotation.y +=
      delta * speed + pointer.x * (hovered ? 0.08 : 0.03);
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      pointer.y * 0.35 + Math.sin(state.clock.elapsedTime * 1.2) * 0.12,
      0.12
    );
    if (spinBoost.current > 0) {
      group.current.rotation.z += delta * spinBoost.current;
      spinBoost.current = THREE.MathUtils.lerp(spinBoost.current, 0, 0.9);
    }
    const s = hovered ? 1.08 : 1;
    group.current.scale.lerp(new THREE.Vector3(s, s, s), 0.1);
  });

  return (
    <group
      ref={group}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = "grab";
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = "auto";
      }}
      onClick={(e) => {
        e.stopPropagation();
        spinBoost.current = 6;
      }}
    >
      <Float speed={3} rotationIntensity={0.8} floatIntensity={1}>
        <RoundedBox args={[1.1, 2.2, 0.12]} radius={0.08} smoothness={4}>
          <meshStandardMaterial
            color={palette.phoneBody}
            metalness={0.75}
            roughness={0.2}
            emissive={palette.phoneBody}
            emissiveIntensity={hovered ? 0.15 : 0.05}
          />
        </RoundedBox>
        <mesh position={[0, 0, 0.07]}>
          <planeGeometry args={[0.95, 1.9]} />
          <meshStandardMaterial
            color={palette.phoneScreen}
            metalness={0.15}
            roughness={0.7}
          />
        </mesh>
      </Float>
    </group>
  );
}

export function ProjectsScene() {
  const { theme } = useTheme();
  const palette = getScenePalette(theme);

  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight position={[3, 4, 5]} intensity={1} color={palette.lightMain} />
      <pointLight position={[-2, 1, 3]} intensity={0.6} color={palette.lightAccent} />
      <PhoneMockup palette={palette} />
    </>
  );
}
