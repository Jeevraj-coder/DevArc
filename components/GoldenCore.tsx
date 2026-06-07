"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";

const services = [
  { text: "📱 Mobile Apps", angleOffset: 0 },
  { text: "🏫 School ERP", angleOffset: (Math.PI * 2) / 6 },
  { text: "🌐 Websites", angleOffset: ((Math.PI * 2) / 6) * 2 },
  { text: "📊 Dashboards", angleOffset: ((Math.PI * 2) / 6) * 3 },
  { text: "☁ Cloud", angleOffset: ((Math.PI * 2) / 6) * 4 },
  { text: "⚙ ERP Systems", angleOffset: ((Math.PI * 2) / 6) * 5 }
];

export default function GoldenCore() {
  const groupRef = useRef<THREE.Group>(null);
  const itemsRef = useRef<THREE.Mesh[]>([]);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    // Rotate the entire ecosystem group slowly
    if (groupRef.current) {
      groupRef.current.rotation.y = time * 0.15;
    }

    // Individual node animations (gentle floating)
    itemsRef.current.forEach((item, index) => {
      if (item) {
        item.position.y = Math.sin(time * 1.5 + index) * 0.25;
      }
    });
  });

  return (
    <group ref={groupRef}>
      {/* Central DEVARC Node */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.8, 32, 32]} />
        <meshBasicMaterial color="#FF7A00" transparent opacity={0.15} />
        
        {/* Core glow */}
        <mesh scale={0.7}>
          <sphereGeometry args={[0.8, 32, 32]} />
          <meshBasicMaterial color="#F5B041" />
        </mesh>

        <Html center>
          <div className="
            px-6 py-3
            rounded-full
            bg-black/90
            border border-orange-500/50
            text-orange-400
            font-black
            tracking-widest
            text-lg
            sm:text-2xl
            shadow-[0_0_30px_rgba(255,122,0,0.3)]
            backdrop-blur-md
            select-none
            "
          >
            DEVARC
          </div>
        </Html>
      </mesh>

      {/* Orbiting Ecosystem Nodes */}
      {services.map((service, index) => {
        // Position them in a circle around the center
        const radius = 2.8;
        const x = Math.cos(service.angleOffset) * radius;
        const z = Math.sin(service.angleOffset) * radius;

        return (
          <mesh
            key={service.text}
            position={[x, 0, z]}
            ref={(el) => {
              if (el) itemsRef.current[index] = el;
            }}
          >
            <sphereGeometry args={[0.1, 8, 8]} />
            <meshBasicMaterial transparent opacity={0} />

            <Html center>
              <div className="
                skeuo
                px-4 py-2
                rounded-2xl
                text-white
                font-bold
                whitespace-nowrap
                border border-white/10
                text-sm sm:text-base
                cursor-pointer
                hover:border-orange-500/50
                hover:scale-105
                transition-all
                duration-300
                shadow-[0_0_20px_rgba(255,122,0,0.15)]
                backdrop-blur-sm
                "
              >
                {service.text}
              </div>
            </Html>
          </mesh>
        );
      })}
    </group>
  );
}
