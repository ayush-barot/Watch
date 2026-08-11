import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { PerspectiveCamera, ContactShadows, Environment } from '@react-three/drei';
import * as THREE from 'three';
import { WatchModel } from './WatchModel';

const FloatingHeroWatch: React.FC = () => {
  const meshRef = useRef<THREE.Group>(null);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMouse({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useFrame((state) => {
    if (meshRef.current) {
      const time = state.clock.getElapsedTime();
      // Floating sine wave motion
      meshRef.current.position.y = Math.sin(time * 1.5) * 0.15;

      // Mouse position reactive rotation interpolation
      meshRef.current.rotation.y = THREE.MathUtils.lerp(
        meshRef.current.rotation.y,
        time * 0.35 + mouse.x * 0.4,
        0.05
      );
      meshRef.current.rotation.x = THREE.MathUtils.lerp(
        meshRef.current.rotation.x,
        0.4 + mouse.y * 0.25,
        0.05
      );
    }
  });

  return (
    <group ref={meshRef} position={[0, 0, 0]}>
      <WatchModel
        caseMaterial="Stainless Steel"
        strapType="Metal Bracelet"
        dialColor="Onyx Black"
        scale={1.15}
      />
    </group>
  );
};

export const HeroWatchScene: React.FC = () => {
  return (
    <div className="w-full h-full relative">
      <Canvas shadows gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}>
        <PerspectiveCamera makeDefault position={[0, 1.5, 7.5]} fov={42} />
        <ambientLight intensity={0.7} />
        <directionalLight position={[8, 12, 8]} intensity={2.0} castShadow />
        <directionalLight position={[-8, -5, -8]} intensity={0.5} color="#94a3b8" />
        <spotLight
          position={[0, 8, 2]}
          intensity={1.5}
          color="#d4af37"
          angle={0.5}
          penumbra={0.7}
        />

        <FloatingHeroWatch />

        <ContactShadows
          position={[0, -2.0, 0]}
          opacity={0.65}
          scale={10}
          blur={2.8}
          far={5}
        />
      </Canvas>
    </div>
  );
};
