import { Canvas, useFrame } from "@react-three/fiber";
import { Sphere, Line } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function GlobeCore() {
  const globeRef = useRef();

  useFrame(() => {
    globeRef.current.rotation.y += 0.002; // smooth rotation
  });

  return (
    <>
      {/* 🌍 Main Globe */}
      <Sphere ref={globeRef} args={[1.6, 64, 64]}>
        <meshStandardMaterial
          color="#9be7ff"
          transparent
          opacity={0.25}
          wireframe
        />
      </Sphere>

      {/* 🌐 Orbiting Data Rings */}
      {[1.9, 2.1, 2.3].map((r, i) => (
        <Line
          key={i}
          points={[
            new THREE.Vector3(-r, 0, 0),
            new THREE.Vector3(r, 0, 0),
          ]}
          rotation={[Math.PI / 2, 0, i]}
          color="#7dd3fc"
          lineWidth={1}
        />
      ))}

      {/* 🔵 Glow Base Ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.6, 0]}>
        <ringGeometry args={[1.8, 2.2, 64]} />
        <meshBasicMaterial
          color="#7dd3fc"
          transparent
          opacity={0.4}
        />
      </mesh>
    </>
  );
}

export default function HoloGlobe() {
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
      {/* Lighting */}
      <ambientLight intensity={0.6} />
      <pointLight position={[5, 5, 5]} intensity={1.2} />

      <GlobeCore />
    </Canvas>
  );
}
