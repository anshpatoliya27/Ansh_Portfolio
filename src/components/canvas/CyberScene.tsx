"use client";

import { Suspense, useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function StarField({ count = 2000 }) {
  const points = useRef<THREE.Points>(null);

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const cyan = new THREE.Color("#00f0ff");
    const purple = new THREE.Color("#8a2be2");
    const white = new THREE.Color("#ffffff");

    for (let i = 0; i < count; i++) {
      // Distribute points in a cylinder around the camera
      const radius = 25 + Math.random() * 40;
      const theta = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * 80;

      pos[i * 3] = radius * Math.cos(theta);
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = radius * Math.sin(theta);

      // Random color assignment
      const r = Math.random();
      const chosenColor = r > 0.6 ? cyan : r > 0.3 ? purple : white;
      col[i * 3] = chosenColor.r;
      col[i * 3 + 1] = chosenColor.g;
      col[i * 3 + 2] = chosenColor.b;
    }
    return [pos, col];
  }, [count]);

  useFrame((state, delta) => {
    if (points.current) {
      points.current.rotation.y += delta * 0.02;
      points.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.03;
    }
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.12}
        vertexColors
        transparent
        opacity={0.85}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function FloatingTechNodes() {
  const group = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!group.current) return;
    
    // Parallax with native scrollY
    const scrollY = typeof window !== "undefined" ? window.scrollY : 0;
    const targetY = scrollY * 0.003;
    
    group.current.position.y = THREE.MathUtils.damp(group.current.position.y, targetY, 3, delta);
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, scrollY * 0.0006, 3, delta);
  });

  return (
    <group ref={group}>
      {/* Node 1: Floating Icosahedron Wireframe */}
      <mesh position={[-7, 2, -10]} rotation={[0.4, 0.6, 0]}>
        <icosahedronGeometry args={[1.6, 1]} />
        <meshStandardMaterial
          color="#00f0ff"
          emissive="#00f0ff"
          emissiveIntensity={0.4}
          wireframe
          transparent
          opacity={0.35}
        />
      </mesh>

      {/* Node 2: Octahedron */}
      <mesh position={[8, -6, -12]} rotation={[0.2, 0.8, 0.4]}>
        <octahedronGeometry args={[2.2, 0]} />
        <meshStandardMaterial
          color="#8a2be2"
          emissive="#8a2be2"
          emissiveIntensity={0.5}
          wireframe
          transparent
          opacity={0.4}
        />
      </mesh>

      {/* Node 3: Torus Halo */}
      <mesh position={[-6, -18, -15]} rotation={[Math.PI / 4, 0.2, 0]}>
        <torusGeometry args={[3, 0.08, 16, 64]} />
        <meshStandardMaterial
          color="#00ff9d"
          emissive="#00ff9d"
          emissiveIntensity={0.6}
          wireframe
          transparent
          opacity={0.3}
        />
      </mesh>

      {/* Node 4: Cyber Crystal Lower */}
      <mesh position={[7, -30, -14]} rotation={[0.5, 0.5, 0]}>
        <dodecahedronGeometry args={[2.5, 0]} />
        <meshStandardMaterial
          color="#00f0ff"
          emissive="#00f0ff"
          emissiveIntensity={0.3}
          wireframe
          transparent
          opacity={0.3}
        />
      </mesh>
    </group>
  );
}

export default function CyberScene() {
  return (
    <div className="w-full h-full absolute inset-0 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 15], fov: 50 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.3} />
          <pointLight position={[15, 20, 10]} intensity={2} color="#00f0ff" />
          <pointLight position={[-15, -20, -10]} intensity={2} color="#8a2be2" />
          
          <StarField count={1800} />
          <FloatingTechNodes />
        </Suspense>
      </Canvas>
    </div>
  );
}
