'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import {
  Environment,
  Float,
  PerspectiveCamera,
  MeshTransmissionMaterial,
  Sphere,
  Ring,
} from '@react-three/drei';
import { Suspense, useRef, useMemo, memo } from 'react';
import * as THREE from 'three';

// Optimized elegant diamond/crystal shape
const CrystalGeometry = memo(function CrystalGeometry() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.15;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
    }
  });

  return (
    <Float speed={0.8} rotationIntensity={0.2} floatIntensity={0.3}>
      <mesh ref={meshRef} scale={1.8}>
        <octahedronGeometry args={[1, 0]} />
        <MeshTransmissionMaterial
          backside
          samples={8}
          thickness={0.4}
          chromaticAberration={0.02}
          anisotropy={0.2}
          distortion={0.05}
          distortionScale={0.1}
          temporalDistortion={0.05}
          iridescence={0.8}
          iridescenceIOR={1.2}
          iridescenceThicknessRange={[100, 400]}
          clearcoat={1}
          attenuationDistance={0.6}
          attenuationColor="#ffffff"
          color="#fafafa"
          transmission={0.98}
          roughness={0}
          ior={2.4}
        />
      </mesh>
    </Float>
  );
});

// Elegant orbital rings
const OrbitalRings = memo(function OrbitalRings() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.08;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.05) * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {[0, 1, 2].map((i) => (
        <Ring
          key={i}
          args={[2.8 + i * 0.3, 2.82 + i * 0.3, 64]}
          rotation={[Math.PI / 2 + i * 0.2, i * 0.3, 0]}
        >
          <meshStandardMaterial
            color="#e4e4e7"
            metalness={0.95}
            roughness={0.05}
            transparent
            opacity={0.5 - i * 0.12}
          />
        </Ring>
      ))}
    </group>
  );
});

// Subtle ambient spheres
const AmbientSpheres = memo(function AmbientSpheres() {
  const groupRef = useRef<THREE.Group>(null);

  const spheres = useMemo(() => {
    return Array.from({ length: 6 }, (_, i) => ({
      position: [
        Math.cos((i / 6) * Math.PI * 2) * 4,
        (Math.random() - 0.5) * 2,
        Math.sin((i / 6) * Math.PI * 2) * 4,
      ] as [number, number, number],
      scale: 0.08 + Math.random() * 0.06,
    }));
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.03;
    }
  });

  return (
    <group ref={groupRef}>
      {spheres.map((sphere, i) => (
        <Sphere key={i} args={[1, 16, 16]} position={sphere.position} scale={sphere.scale}>
          <meshStandardMaterial
            color="#d4d4d8"
            metalness={0.9}
            roughness={0.1}
            transparent
            opacity={0.6}
          />
        </Sphere>
      ))}
    </group>
  );
});

// Optimized scene with reduced complexity
function Scene() {
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={35} />

      {/* Clean, premium lighting */}
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 8, 5]} intensity={1.2} color="#ffffff" />
      <directionalLight position={[-5, -3, -5]} intensity={0.3} color="#f5f5f5" />
      <pointLight position={[0, 5, 0]} intensity={0.5} color="#ffffff" />

      {/* Main elements */}
      <CrystalGeometry />
      <OrbitalRings />
      <AmbientSpheres />

      {/* Studio environment for premium reflections */}
      <Environment preset="studio" environmentIntensity={0.4} />
    </>
  );
}

// Performance-optimized canvas settings
export default function HeroScene() {
  return (
    <Canvas
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
        stencil: false,
        depth: true,
      }}
      dpr={[1, 1.5]} // Limit DPR for performance
      performance={{ min: 0.5 }}
      className="!absolute inset-0"
      style={{ background: 'transparent' }}
    >
      <Suspense fallback={null}>
        <Scene />
      </Suspense>
    </Canvas>
  );
}
