"use client";

import { useRef, useState, useTransition } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

function CoreOrb() {
  const coreRef = useRef<THREE.Mesh>(null);
  const outerLatticeRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.4;
      coreRef.current.rotation.x = Math.sin(t * 0.5) * 0.2;
      const scale = 1.3 + Math.sin(t * 2) * 0.05;
      coreRef.current.scale.set(scale, scale, scale);
    }

    if (outerLatticeRef.current) {
      outerLatticeRef.current.rotation.y = -t * 0.25;
      outerLatticeRef.current.rotation.z = t * 0.15;
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = t * 0.6;
      ring1Ref.current.rotation.y = t * 0.3;
    }

    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = -t * 0.5;
      ring2Ref.current.rotation.z = t * 0.4;
    }

    if (ring3Ref.current) {
      ring3Ref.current.rotation.x = -t * 0.3;
      ring3Ref.current.rotation.z = -t * 0.7;
    }
  });

  return (
    <group>
      {/* Central Pulsating Core */}
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[1.1, 2]} />
        <meshStandardMaterial
          color="#00f0ff"
          emissive="#00f0ff"
          emissiveIntensity={0.8}
          roughness={0.1}
          metalness={0.9}
          wireframe={false}
        />
      </mesh>

      {/* Outer Holographic Lattice */}
      <mesh ref={outerLatticeRef}>
        <dodecahedronGeometry args={[1.8, 1]} />
        <meshStandardMaterial
          color="#8a2be2"
          emissive="#8a2be2"
          emissiveIntensity={0.6}
          wireframe
          transparent
          opacity={0.7}
        />
      </mesh>

      {/* Gyroscopic Rings */}
      {/* Ring 1 - Cyan */}
      <mesh ref={ring1Ref}>
        <torusGeometry args={[2.3, 0.025, 16, 100]} />
        <meshStandardMaterial
          color="#00f0ff"
          emissive="#00f0ff"
          emissiveIntensity={0.9}
        />
      </mesh>

      {/* Ring 2 - Electric Violet */}
      <mesh ref={ring2Ref}>
        <torusGeometry args={[2.6, 0.02, 16, 100]} />
        <meshStandardMaterial
          color="#8a2be2"
          emissive="#8a2be2"
          emissiveIntensity={0.9}
        />
      </mesh>

      {/* Ring 3 - Radiant Emerald */}
      <mesh ref={ring3Ref}>
        <torusGeometry args={[2.9, 0.015, 16, 100]} />
        <meshStandardMaterial
          color="#00ff9d"
          emissive="#00ff9d"
          emissiveIntensity={0.8}
        />
      </mesh>
    </group>
  );
}

function InteractiveStage() {
  const stageRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!stageRef.current) return;
    
    // Smooth pointer following
    const targetX = (state.pointer.x * Math.PI) / 4;
    const targetY = (-state.pointer.y * Math.PI) / 4;

    stageRef.current.rotation.y = THREE.MathUtils.damp(
      stageRef.current.rotation.y,
      targetX,
      3,
      delta
    );
    stageRef.current.rotation.x = THREE.MathUtils.damp(
      stageRef.current.rotation.x,
      targetY,
      3,
      delta
    );
  });

  return (
    <group ref={stageRef}>
      <Float speed={2.5} rotationIntensity={0.5} floatIntensity={1.2}>
        <CoreOrb />
      </Float>
    </group>
  );
}

export default function HolographicCore() {
  return (
    <div className="w-full h-full min-h-[380px] md:min-h-[480px] relative flex items-center justify-center cursor-grab active:cursor-grabbing">
      {/* Background ambient glow behind canvas */}
      <div className="absolute inset-0 bg-gradient-to-tr from-brand-cyan/20 via-brand-purple/20 to-transparent blur-3xl opacity-60 pointer-events-none rounded-full" />
      
      <Canvas
        camera={{ position: [0, 0, 7], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 10, 7]} intensity={1.5} />
        <pointLight position={[-5, -5, -5]} color="#00f0ff" intensity={2} />
        <pointLight position={[5, 5, 5]} color="#8a2be2" intensity={2} />
        <InteractiveStage />
      </Canvas>
    </div>
  );
}
