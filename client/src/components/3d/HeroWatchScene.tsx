import { supports3D, Preview } from './Preview';
import React, { useRef, memo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { PerspectiveCamera, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import { WatchModel } from './WatchModel';

/**
 * Zero-Jank Floating Hero Watch Component
 * Eliminates mousemove state updates by leveraging R3F state.pointer
 */
const FloatingHeroWatch: React.FC = memo(() => {
  const meshRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    const time = state.clock.getElapsedTime();
    const clampedDelta = Math.min(delta, 0.1);

    // Floating sine wave motion
    meshRef.current.position.y = Math.sin(time * 1.5) * 0.15;

    // Direct state.pointer interpolation without React state updates!
    const targetRotY = time * 0.35 + state.pointer.x * 0.4;
    const targetRotX = 0.4 + state.pointer.y * 0.25;

    meshRef.current.rotation.y = THREE.MathUtils.damp(
      meshRef.current.rotation.y,
      targetRotY,
      4,
      clampedDelta
    );
    meshRef.current.rotation.x = THREE.MathUtils.damp(
      meshRef.current.rotation.x,
      targetRotX,
      4,
      clampedDelta
    );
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
});

FloatingHeroWatch.displayName = 'FloatingHeroWatch';

export const HeroWatchScene: React.FC = memo(() => {
  return (
    <div className="w-full h-full relative pointer-events-auto">
      {supports3D ? <Canvas
        dpr={[1, 1.5]} // Cap DPI to 1.5x max for ultra-smooth 60 FPS
        shadows
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          preserveDrawingBuffer: false,
        }}
      >
        <PerspectiveCamera makeDefault position={[0, 1.5, 7.5]} fov={42} />
        <ambientLight intensity={0.7} />
        <directionalLight
          position={[8, 12, 8]}
          intensity={2.0}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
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
          opacity={0.6}
          scale={10}
          blur={2.5}
          far={5}
          resolution={512}
        />
      </Canvas> : <Preview caseMaterial="Rose Gold" />}
    </div>
  );
});

HeroWatchScene.displayName = 'HeroWatchScene';
