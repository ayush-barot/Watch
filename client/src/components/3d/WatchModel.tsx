import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export interface WatchModelProps {
  caseMaterial?: 'Stainless Steel' | 'Titanium' | 'Rose Gold' | 'Black DLC';
  strapType?: 'Black Leather' | 'Brown Leather' | 'Metal Bracelet' | 'Rubber';
  dialColor?: 'Onyx Black' | 'Sunburst Silver' | 'Midnight Blue' | 'Emerald Green';
  modelPath?: string;
  autoRotate?: boolean;
  scale?: number;
  rotation?: [number, number, number];
}

/**
 * High-Performance Zero-Jank 60FPS 3D Watch Component
 * - Eliminates React state re-renders inside useFrame by using direct Ref mutations.
 * - Pre-computes geometries, transforms, and materials via useMemo.
 * - Optimized for smooth 60 FPS rendering on high-DPI displays.
 */
export const WatchModel: React.FC<WatchModelProps> = ({
  caseMaterial = 'Stainless Steel',
  strapType = 'Metal Bracelet',
  dialColor = 'Onyx Black',
  autoRotate = false,
  scale = 1,
  rotation = [0, 0, 0],
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const secondHandRef = useRef<THREE.Mesh>(null);
  const minuteHandRef = useRef<THREE.Mesh>(null);
  const hourHandRef = useRef<THREE.Mesh>(null);

  // 1. Memoize Material Configs to prevent object creation during re-renders
  const caseMatConfig = useMemo(() => {
    switch (caseMaterial) {
      case 'Titanium':
        return { color: '#64748b', metalness: 0.88, roughness: 0.35 };
      case 'Rose Gold':
        return { color: '#e5c158', metalness: 0.92, roughness: 0.16 };
      case 'Black DLC':
        return { color: '#1e293b', metalness: 0.85, roughness: 0.22 };
      case 'Stainless Steel':
      default:
        return { color: '#e2e8f0', metalness: 0.95, roughness: 0.12 };
    }
  }, [caseMaterial]);

  const strapMatConfig = useMemo(() => {
    switch (strapType) {
      case 'Black Leather':
        return { color: '#18181b', roughness: 0.75, metalness: 0.05 };
      case 'Brown Leather':
        return { color: '#4a2e19', roughness: 0.7, metalness: 0.05 };
      case 'Rubber':
        return { color: '#09090b', roughness: 0.85, metalness: 0.0 };
      case 'Metal Bracelet':
      default:
        return caseMatConfig;
    }
  }, [strapType, caseMatConfig]);

  const dialHex = useMemo(() => {
    switch (dialColor) {
      case 'Sunburst Silver':
        return '#cbd5e1';
      case 'Midnight Blue':
        return '#0b192c';
      case 'Emerald Green':
        return '#064e3b';
      case 'Onyx Black':
      default:
        return '#090a0f';
    }
  }, [dialColor]);

  // 2. Shared Geometries Memoization (Instantiated Once)
  const geometries = useMemo(() => {
    return {
      caseOuter: new THREE.CylinderGeometry(2.0, 2.05, 0.45, 48),
      bezel: new THREE.CylinderGeometry(1.98, 2.02, 0.12, 48),
      tachymeter: new THREE.RingGeometry(1.72, 1.95, 48),
      dialFace: new THREE.CylinderGeometry(1.72, 1.72, 0.02, 48),
      markerMain: new THREE.BoxGeometry(0.08, 0.03, 0.24),
      markerSub: new THREE.BoxGeometry(0.05, 0.03, 0.15),
      subDial: new THREE.CircleGeometry(0.35, 24),
      brandLogo: new THREE.BoxGeometry(0.6, 0.01, 0.1),
      pinion: new THREE.CylinderGeometry(0.08, 0.08, 0.08, 24),
      hourHand: new THREE.BoxGeometry(0.07, 0.02, 0.8),
      minuteHand: new THREE.BoxGeometry(0.05, 0.02, 1.2),
      secondHand: new THREE.BoxGeometry(0.02, 0.01, 1.4),
      glass: new THREE.CylinderGeometry(1.92, 1.92, 0.08, 48),
      crown: new THREE.CylinderGeometry(0.22, 0.22, 0.25, 24),
      pusher: new THREE.CylinderGeometry(0.14, 0.14, 0.2, 24),
      metalLink: new THREE.BoxGeometry(1.7, 0.2, 0.4),
      strapPiece: new THREE.BoxGeometry(1.65, 0.22, 2.8),
    };
  }, []);

  // 3. Materials Memoization
  const materials = useMemo(() => {
    return {
      case: new THREE.MeshStandardMaterial({
        color: caseMatConfig.color,
        metalness: caseMatConfig.metalness,
        roughness: caseMatConfig.roughness,
        envMapIntensity: 1.5,
      }),
      strap: new THREE.MeshStandardMaterial({
        color: strapMatConfig.color,
        roughness: strapMatConfig.roughness,
        metalness: strapMatConfig.metalness,
      }),
      dial: new THREE.MeshStandardMaterial({
        color: dialHex,
        roughness: 0.2,
        metalness: 0.6,
        envMapIntensity: 2.0,
      }),
      marker: new THREE.MeshStandardMaterial({
        color: caseMaterial === 'Rose Gold' ? '#fde047' : '#ffffff',
        metalness: 0.9,
        roughness: 0.1,
      }),
      subDialMat: new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.5 }),
      brandMat: new THREE.MeshStandardMaterial({ color: '#d4af37', metalness: 0.9, roughness: 0.1 }),
      secondHandMat: new THREE.MeshStandardMaterial({ color: '#d4af37', metalness: 0.8, roughness: 0.2 }),
      glassMat: new THREE.MeshPhysicalMaterial({
        color: '#ffffff',
        transmission: 0.92,
        opacity: 0.95,
        transparent: true,
        roughness: 0.05,
        ior: 1.5,
        reflectivity: 0.8,
        clearcoat: 0.8,
        clearcoatRoughness: 0.05,
      }),
    };
  }, [caseMatConfig, strapMatConfig, dialHex, caseMaterial]);

  // 4. Pre-calculated Hour Markers Positions
  const markerTransforms = useMemo(() => {
    return Array.from({ length: 12 }).map((_, i) => {
      const angle = (i * Math.PI) / 6;
      const radius = 1.45;
      return {
        key: i,
        position: [Math.sin(angle) * radius, 0.28, -Math.cos(angle) * radius] as [number, number, number],
        rotation: [0, -angle, 0] as [number, number, number],
        isMain: i % 3 === 0,
      };
    });
  }, []);

  // 5. Zero-Allocation Delta Time Frame Loop for smooth 60 FPS
  useFrame((state, delta) => {
    const clampedDelta = Math.min(delta, 0.1);

    if (groupRef.current && autoRotate) {
      groupRef.current.rotation.y += clampedDelta * 0.4;
    }

    // Imperative hand rotation update without triggering React state re-renders
    const time = state.clock.getElapsedTime();
    const secs = time % 60;
    const mins = (time / 60) % 60;
    const hours = (time / 3600) % 12;

    if (secondHandRef.current) {
      secondHandRef.current.rotation.z = -secs * ((Math.PI * 2) / 60);
    }
    if (minuteHandRef.current) {
      minuteHandRef.current.rotation.z = -mins * ((Math.PI * 2) / 60);
    }
    if (hourHandRef.current) {
      hourHandRef.current.rotation.z = -hours * ((Math.PI * 2) / 12);
    }
  });

  return (
    <group ref={groupRef} scale={scale} rotation={rotation} dispose={null}>
      {/* Outer Case Body */}
      <mesh geometry={geometries.caseOuter} material={materials.case} castShadow receiveShadow />

      {/* Bezel Ring */}
      <mesh position={[0, 0.23, 0]} geometry={geometries.bezel} material={materials.case} castShadow receiveShadow />

      {/* Tachymeter Ring */}
      <mesh position={[0, 0.28, 0]} geometry={geometries.tachymeter} material={materials.subDialMat} />

      {/* Dial Face */}
      <mesh position={[0, 0.26, 0]} geometry={geometries.dialFace} material={materials.dial} receiveShadow />

      {/* Pre-calculated Hour Markers */}
      {markerTransforms.map(({ key, position, rotation: rot, isMain }) => (
        <mesh
          key={key}
          position={position}
          rotation={rot}
          geometry={isMain ? geometries.markerMain : geometries.markerSub}
          material={materials.marker}
          castShadow
        />
      ))}

      {/* Sub-dials */}
      <mesh position={[-0.6, 0.27, 0]} rotation={[-Math.PI / 2, 0, 0]} geometry={geometries.subDial} material={materials.subDialMat} />
      <mesh position={[0.6, 0.27, 0]} rotation={[-Math.PI / 2, 0, 0]} geometry={geometries.subDial} material={materials.subDialMat} />

      {/* Brand Accent */}
      <mesh position={[0, 0.27, -0.7]} geometry={geometries.brandLogo} material={materials.brandMat} />

      {/* Pinion */}
      <mesh position={[0, 0.32, 0]} geometry={geometries.pinion} material={materials.case} />

      {/* Hour Hand */}
      <group position={[0, 0.31, 0]}>
        <mesh ref={hourHandRef} position={[0, 0, 0]}>
          <mesh position={[0, 0, -0.45]} geometry={geometries.hourHand} material={materials.marker} />
        </mesh>
      </group>

      {/* Minute Hand */}
      <group position={[0, 0.33, 0]}>
        <mesh ref={minuteHandRef} position={[0, 0, 0]}>
          <mesh position={[0, 0, -0.65]} geometry={geometries.minuteHand} material={materials.marker} />
        </mesh>
      </group>

      {/* Second Hand */}
      <group position={[0, 0.35, 0]}>
        <mesh ref={secondHandRef} position={[0, 0, 0]}>
          <mesh position={[0, 0, -0.7]} geometry={geometries.secondHand} material={materials.secondHandMat} />
        </mesh>
      </group>

      {/* Sapphire Glass */}
      <mesh position={[0, 0.33, 0]} geometry={geometries.glass} material={materials.glassMat} />

      {/* Crown */}
      <mesh position={[2.1, 0, 0]} rotation={[0, 0, Math.PI / 2]} geometry={geometries.crown} material={materials.case} castShadow />

      {/* Pushers */}
      <mesh position={[1.98, 0, 0.8]} rotation={[0, -0.4, Math.PI / 2]} geometry={geometries.pusher} material={materials.case} />

      {/* Strap / Bracelet */}
      {strapType === 'Metal Bracelet' ? (
        <group>
          {Array.from({ length: 6 }).map((_, i) => (
            <React.Fragment key={`link-${i}`}>
              <mesh position={[0, -0.05 - i * 0.03, -2.2 - i * 0.45]} geometry={geometries.metalLink} material={materials.strap} castShadow />
              <mesh position={[0, -0.05 - i * 0.03, 2.2 + i * 0.45]} geometry={geometries.metalLink} material={materials.strap} castShadow />
            </React.Fragment>
          ))}
        </group>
      ) : (
        <group>
          <mesh position={[0, -0.05, -3.4]} rotation={[0.15, 0, 0]} geometry={geometries.strapPiece} material={materials.strap} castShadow />
          <mesh position={[0, -0.05, 3.4]} rotation={[-0.15, 0, 0]} geometry={geometries.strapPiece} material={materials.strap} castShadow />
        </group>
      )}
    </group>
  );
};

