import { Canvas, useFrame } from "@react-three/fiber";
import { Box, Edges, Line, Text } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function BuildingCore() {
  const buildingRef = useRef();
  const windowRefs = useRef([]);
  const scanRef = useRef();

 useFrame(({ clock, mouse }) => {
  const t = clock.elapsedTime;

  // 🌊 Subtle floating
  buildingRef.current.position.y = Math.sin(t) * 0.06;

  // 🖱️ STRONGER GLOBAL MOUSE REACTION
  const maxRotY = 0.6; // left ↔ right
  const maxRotX = 0.35; // top ↕ bottom

  const targetRotY = THREE.MathUtils.clamp(
    mouse.x * maxRotY,
    -maxRotY,
    maxRotY
  );

  const targetRotX = THREE.MathUtils.clamp(
    mouse.y * maxRotX,
    -maxRotX,
    maxRotX
  );

  // Smooth interpolation (premium feel)
  buildingRef.current.rotation.y = THREE.MathUtils.lerp(
    buildingRef.current.rotation.y,
    targetRotY,
    0.08
  );

  buildingRef.current.rotation.x = THREE.MathUtils.lerp(
    buildingRef.current.rotation.x,
    targetRotX,
    0.08
  );

  // 🌐 GRID REACTION (SPREAD FEEL)
  buildingRef.current.children.forEach((child) => {
    if (child.type === "Line") {
      child.material.opacity =
        0.25 + Math.abs(mouse.x + mouse.y) * 0.15;
    }
  });

  // 💡 Animate windows (data activity)
  windowRefs.current.forEach((mat, i) => {
    if (!mat) return;
    mat.emissiveIntensity =
      0.4 + Math.sin(t * 2 + i) * 0.3;
  });

  // 🔦 Vertical scan light
  if (scanRef.current) {
    scanRef.current.position.y = (t % 3.5) - 0.6;
  }
});

  return (
    <group ref={buildingRef}>
      {/* FLOORS */}
      {[0, 1, 2, 3, 4].map((level) => (
        <group key={level} position={[0, level * 0.6, 0]}>
          <Box args={[2.2, 0.5, 2.2]}>
            <meshStandardMaterial
              color="#0b1220"
              emissive="#38bdf8"
              emissiveIntensity={0.25}
            />
          </Box>

          <Edges scale={1.01} color="#7dd3fc" />

          {/* DATA WINDOWS */}
          {[...Array(6)].map((_, i) => (
            <mesh
              key={i}
              position={[-0.8 + i * 0.32, 0.05, 1.12]}
            >
              <boxGeometry args={[0.18, 0.15, 0.02]} />
              <meshStandardMaterial
                ref={(el) =>
                  (windowRefs.current[level * 6 + i] = el)
                }
                color="#020617"
                emissive="#7dd3fc"
                emissiveIntensity={0.4}
              />
            </mesh>
          ))}
        </group>
      ))}

      {/* 🔦 VERTICAL SCAN LIGHT */}
      <mesh ref={scanRef} position={[0, -0.5, 0]}>
        <boxGeometry args={[2.4, 0.05, 2.4]} />
        <meshBasicMaterial
          color="#7dd3fc"
          transparent
          opacity={0.35}
        />
      </mesh>

      {/* 🟦 GLOW BASE */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.4, 0]}>
        <ringGeometry args={[1.6, 2.4, 64]} />
        <meshBasicMaterial
          color="#38bdf8"
          transparent
          opacity={0.35}
        />
      </mesh>

      {/* 🌐 EXPANDED HOLOGRAPHIC CITY GRID */}
{[...Array(24)].map((_, i) => {
  const pos = -6 + i * 0.5;
  return (
    <Line
      key={`x-${i}`}
      points={[
        new THREE.Vector3(pos, -0.41, -6),
        new THREE.Vector3(pos, -0.41, 6),
      ]}
      color="#38bdf8"
      transparent
      opacity={0.35}
    />
  );
})}

{[...Array(24)].map((_, i) => {
  const pos = -6 + i * 0.5;
  return (
    <Line
      key={`z-${i}`}
      points={[
        new THREE.Vector3(-6, -0.41, pos),
        new THREE.Vector3(6, -0.41, pos),
      ]}
      color="#38bdf8"
      transparent
      opacity={0.35}
    />
  );
})}


      {/* 🏷️ FLOATING HOLOGRAPHIC LABELS */}
      <Text
        position={[2.6, 1.8, 0]}
        fontSize={0.25}
        color="#7dd3fc"
        anchorX="center"
        anchorY="middle"
      >
        AI
      </Text>

      <Text
        position={[-2.6, 2.4, 0]}
        fontSize={0.22}
        color="#38bdf8"
        anchorX="center"
        anchorY="middle"
      >
        CLOUD
      </Text>

      <Text
        position={[0, 3.2, 2.6]}
        fontSize={0.22}
        color="#9be7ff"
        anchorX="center"
        anchorY="middle"
      >
        DATA
      </Text>
    </group>
  );
}

export default function TechBuilding() {
  return (
    <Canvas
      camera={{ position: [4, 3, 6], fov: 45 }}
      dpr={[1, 2]}
      gl={{ antialias: true }}
    >
      {/* LIGHTING */}
      <ambientLight intensity={0.6} />
      <pointLight position={[5, 6, 5]} intensity={1.8} />
      <pointLight position={[-5, 4, -5]} intensity={1.2} />

      <BuildingCore />
    </Canvas>
  );
}
