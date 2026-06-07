"use client";

import { Canvas } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import GoldenCore from "./GoldenCore";

export default function ThreeScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 50 }}
      style={{
        width: "100%",
        height: "100%"
      }}
    >
      <ambientLight intensity={3} />

      <directionalLight
        position={[5, 5, 5]}
        intensity={3}
      />

      <pointLight
        position={[-5, -5, 5]}
        intensity={2}
        color="#ff7a00"
      />

      <Float
        speed={2}
        rotationIntensity={2}
      >
        <GoldenCore />
      </Float>

      <Sparkles
        count={80}
        scale={8}
        size={2}
      />
    </Canvas>
  );
}
