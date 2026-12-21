import { supports3D, Preview } from './Preview';
import React, { useEffect, useRef, useState, memo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { PerspectiveCamera, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WatchModel } from './WatchModel';

gsap.registerPlugin(ScrollTrigger);

interface AnimatedStoryWatchProps {
  progressRef: React.MutableRefObject<number>;
}

/**
 * Scroll Story 3D Watch Model with Ref-based zero-jank animation loop
 */
const AnimatedStoryWatch: React.FC<AnimatedStoryWatchProps> = memo(({ progressRef }) => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!groupRef.current) return;

    const progress = progressRef.current;
    const clampedDelta = Math.min(delta, 0.1);

    let targetRotY = progress * Math.PI * 2.5;
    let targetRotX = 0.3;
    let targetRotZ = 0;
    let targetPosZ = 0;

    if (progress <= 0.25) {
      targetRotX = 0.2 + progress * 0.4;
      targetPosZ = 0;
    } else if (progress <= 0.5) {
      const p = (progress - 0.25) / 0.25;
      targetRotX = 0.1;
      targetPosZ = p * 2.5;
    } else if (progress <= 0.75) {
      const p = (progress - 0.5) / 0.25;
      targetRotX = 0.1;
      targetRotY = Math.PI * 0.5 + p * 0.2;
      targetRotZ = p * 0.3;
      targetPosZ = 1.8 - p * 0.5;
    } else {
      const p = (progress - 0.75) / 0.25;
      targetRotX = 0.3 - p * 0.1;
      targetRotY = Math.PI * 2 + p * Math.PI * 0.5;
      targetPosZ = 0;
    }

    groupRef.current.rotation.x = THREE.MathUtils.damp(groupRef.current.rotation.x, targetRotX, 4, clampedDelta);
    groupRef.current.rotation.y = THREE.MathUtils.damp(groupRef.current.rotation.y, targetRotY, 4, clampedDelta);
    groupRef.current.rotation.z = THREE.MathUtils.damp(groupRef.current.rotation.z, targetRotZ, 4, clampedDelta);
    groupRef.current.position.z = THREE.MathUtils.damp(groupRef.current.position.z, targetPosZ, 4, clampedDelta);
  });

  return (
    <group ref={groupRef}>
      <WatchModel
        caseMaterial="Titanium"
        strapType="Metal Bracelet"
        dialColor="Midnight Blue"
        scale={1.2}
      />
    </group>
  );
});

AnimatedStoryWatch.displayName = 'AnimatedStoryWatch';

export const ScrollStoryScene: React.FC = memo(() => {
  const containerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<number>(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.5,
        onUpdate: (self) => {
          progressRef.current = self.progress;
          // Step progress for text transitions to minimize React state changes
          setScrollProgress(Math.round(self.progress * 100) / 100);
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const storySteps = [
    {
      title: 'CRAFTED WITHOUT COMPROMISE',
      subtitle: 'Forged from Grade-5 aerospace titanium and sapphire crystal.',
      range: [0.15, 0.35],
    },
    {
      title: 'PRECISION IN EVERY DETAIL',
      subtitle: 'In-house automatic movement oscillating at 28,800 vibrations per hour.',
      range: [0.38, 0.58],
    },
    {
      title: 'ENGINEERED FOR PERFORMANCE',
      subtitle: 'Water resistant to 300 meters with anti-magnetic Faraday shielding.',
      range: [0.61, 0.81],
    },
    {
      title: 'YOUR TIME. YOUR SIGNATURE.',
      subtitle: 'Designed for visionary leaders who define their own era.',
      range: [0.84, 0.99],
    },
  ];

  return (
    <div ref={containerRef} className="relative w-full h-[500vh] bg-black">
      {/* Sticky 3D Canvas Viewport */}
      <div className="sticky top-0 w-full h-screen overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          {supports3D ? <Canvas
            dpr={[1, 1.5]}
            shadows
            gl={{
              antialias: true,
              alpha: true,
              powerPreference: 'high-performance',
              preserveDrawingBuffer: false,
            }}
          >
            <PerspectiveCamera makeDefault position={[0, 1, 7]} fov={42} />
            <ambientLight intensity={0.6} />
            <directionalLight
              position={[10, 15, 10]}
              intensity={2.2}
              castShadow
              shadow-mapSize-width={1024}
              shadow-mapSize-height={1024}
            />
            <directionalLight position={[-10, -10, -10]} intensity={0.4} color="#94a3b8" />
            <spotLight position={[0, 8, 2]} intensity={1.5} color="#d4af37" angle={0.5} penumbra={0.7} />

            <AnimatedStoryWatch progressRef={progressRef} />

            <ContactShadows position={[0, -2.0, 0]} opacity={0.6} scale={10} blur={2.5} far={5} resolution={512} />
          </Canvas> : <Preview dialColor="Midnight Blue" />}
        </div>

        {/* Dynamic Story Text Overlay */}
        <div className="relative z-10 text-center max-w-3xl px-6 pointer-events-none">
          {storySteps.map((step, idx) => {
            const isActive = scrollProgress >= step.range[0] && scrollProgress <= step.range[1];
            return (
              <div
                key={idx}
                className={`transition-all duration-700 transform ${
                  isActive
                    ? 'opacity-100 translate-y-0 scale-100'
                    : 'opacity-0 translate-y-8 scale-95 absolute inset-0'
                }`}
              >
                <div className="inline-block mb-3 px-3 py-1 bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono tracking-widest uppercase rounded-full">
                  Phase 0{idx + 2} • Engineering
                </div>
                <h2 className="text-3xl sm:text-5xl md:text-6xl font-extralight tracking-tight text-white uppercase mb-4">
                  {step.title}
                </h2>
                <p className="text-gray-400 text-sm sm:text-lg max-w-xl mx-auto font-light leading-relaxed">
                  {step.subtitle}
                </p>
              </div>
            );
          })}
        </div>

        {/* Scroll Progress Bar */}
        <div className="absolute left-8 bottom-12 hidden md:flex items-center space-x-3 text-xs tracking-widest uppercase text-gray-500">
          <span>01</span>
          <div className="w-24 h-0.5 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-amber-400 transition-all duration-100"
              style={{ width: `${scrollProgress * 100}%` }}
            />
          </div>
          <span>05</span>
        </div>
      </div>
    </div>
  );
});

ScrollStoryScene.displayName = 'ScrollStoryScene';
