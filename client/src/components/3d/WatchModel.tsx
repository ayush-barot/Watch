import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useGLTF } from '@react-three/drei';

export interface WatchModelProps {
  caseMaterial?: 'Stainless Steel' | 'Titanium' | 'Rose Gold' | 'Black DLC';
  strapType?: 'Black Leather' | 'Brown Leather' | 'Metal Bracelet' | 'Rubber';
  dialColor?: 'Onyx Black' | 'Sunburst Silver' | 'Midnight Blue' | 'Emerald Green';
  modelPath?: string;
  autoRotate?: boolean;
  scale?: number;
  rotation?: [number, number, number];
}

export const WatchModel: React.FC<WatchModelProps> = ({
  caseMaterial = 'Stainless Steel',
  strapType = 'Metal Bracelet',
  dialColor = 'Onyx Black',
  modelPath,
  autoRotate = false,
  scale = 1,
  rotation = [0, 0, 0]
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const secondHandRef = useRef<THREE.Mesh>(null);
  const minuteHandRef = useRef<THREE.Mesh>(null);
  const hourHandRef = useRef<THREE.Mesh>(null);

  // Material & Color Configurations
  const getCaseMaterial = () => {
    switch (caseMaterial) {
      case 'Titanium':
        return { color: '#64748b', metalness: 0.85, roughness: 0.35 };
      case 'Rose Gold':
        return { color: '#e5c158', metalness: 0.9, roughness: 0.18 };
      case 'Black DLC':
        return { color: '#1e293b', metalness: 0.8, roughness: 0.25 };
      case 'Stainless Steel':
      default:
        return { color: '#e2e8f0', metalness: 0.95, roughness: 0.12 };
    }
  };

  const getStrapMaterial = () => {
    switch (strapType) {
      case 'Black Leather':
        return { color: '#18181b', roughness: 0.75, metalness: 0.05 };
      case 'Brown Leather':
        return { color: '#4a2e19', roughness: 0.7, metalness: 0.05 };
      case 'Rubber':
        return { color: '#09090b', roughness: 0.85, metalness: 0.0 };
      case 'Metal Bracelet':
      default:
        return getCaseMaterial();
    }
  };

  const getDialColorHex = () => {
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
  };

  const caseMat = getCaseMaterial();
  const strapMat = getStrapMaterial();
  const dialHex = getDialColorHex();

  // Animation Loop for Watch Hands & Auto-Rotation
  useFrame((state, delta) => {
    if (groupRef.current && autoRotate) {
      groupRef.current.rotation.y += delta * 0.4;
    }

    const date = new Date();
    const secs = date.getSeconds() + date.getMilliseconds() / 1000;
    const mins = date.getMinutes() + secs / 60;
    const hours = (date.getHours() % 12) + mins / 60;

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
      {/* --- WATCH CASE OUTER BODY --- */}
      <mesh position={[0, 0, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[2.0, 2.05, 0.45, 64]} />
        <meshStandardMaterial
          color={caseMat.color}
          metalness={caseMat.metalness}
          roughness={caseMat.roughness}
          envMapIntensity={1.5}
        />
      </mesh>

      {/* --- BEZEL RING WITH STEPPED PROFILE --- */}
      <mesh position={[0, 0.23, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.98, 2.02, 0.12, 64]} />
        <meshStandardMaterial
          color={caseMat.color}
          metalness={caseMat.metalness}
          roughness={caseMat.roughness * 0.8}
        />
      </mesh>

      {/* --- INNER BEZEL TACHYMETER RING --- */}
      <mesh position={[0, 0.28, 0]}>
        <ringGeometry args={[1.72, 1.95, 64]} />
        <meshStandardMaterial color="#0f172a" roughness={0.4} side={THREE.DoubleSide} />
      </mesh>

      {/* --- WATCH DIAL FACE --- */}
      <mesh position={[0, 0.26, 0]} receiveShadow>
        <cylinderGeometry args={[1.72, 1.72, 0.02, 64]} />
        <meshStandardMaterial
          color={dialHex}
          roughness={0.2}
          metalness={0.6}
          envMapIntensity={2.0}
        />
      </mesh>

      {/* --- HOUR MARKERS (12 Metallic indices) --- */}
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i * Math.PI) / 6;
        const radius = 1.45;
        const x = Math.sin(angle) * radius;
        const z = -Math.cos(angle) * radius;
        const isMain = i % 3 === 0;

        return (
          <mesh
            key={i}
            position={[x, 0.28, z]}
            rotation={[0, -angle, 0]}
            castShadow
          >
            <boxGeometry args={[isMain ? 0.08 : 0.05, 0.03, isMain ? 0.24 : 0.15]} />
            <meshStandardMaterial
              color={caseMaterial === 'Rose Gold' ? '#fde047' : '#ffffff'}
              metalness={0.9}
              roughness={0.1}
            />
          </mesh>
        );
      })}

      {/* --- CHRONOGRAPH SUB-DIALS --- */}
      <mesh position={[-0.6, 0.27, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.35, 32]} />
        <meshStandardMaterial color="#1e293b" roughness={0.5} />
      </mesh>
      <mesh position={[0.6, 0.27, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.35, 32]} />
        <meshStandardMaterial color="#1e293b" roughness={0.5} />
      </mesh>

      {/* --- AURELIS BRAND TEXT ACCENT --- */}
      <mesh position={[0, 0.27, -0.7]}>
        <boxGeometry args={[0.6, 0.01, 0.1]} />
        <meshStandardMaterial color="#d4af37" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* --- HANDS CENTER PINION --- */}
      <mesh position={[0, 0.32, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 0.08, 32]} />
        <meshStandardMaterial color={caseMat.color} metalness={0.9} roughness={0.1} />
      </mesh>

      {/* --- HOUR HAND --- */}
      <group position={[0, 0.31, 0]}>
        <mesh ref={hourHandRef} position={[0, 0, 0]}>
          <mesh position={[0, 0, -0.45]}>
            <boxGeometry args={[0.07, 0.02, 0.8]} />
            <meshStandardMaterial
              color={caseMaterial === 'Rose Gold' ? '#e5c158' : '#f8fafc'}
              metalness={0.9}
              roughness={0.1}
            />
          </mesh>
        </mesh>
      </group>

      {/* --- MINUTE HAND --- */}
      <group position={[0, 0.33, 0]}>
        <mesh ref={minuteHandRef} position={[0, 0, 0]}>
          <mesh position={[0, 0, -0.65]}>
            <boxGeometry args={[0.05, 0.02, 1.2]} />
            <meshStandardMaterial
              color={caseMaterial === 'Rose Gold' ? '#fef08a' : '#ffffff'}
              metalness={0.95}
              roughness={0.05}
            />
          </mesh>
        </mesh>
      </group>

      {/* --- SECOND HAND --- */}
      <group position={[0, 0.35, 0]}>
        <mesh ref={secondHandRef} position={[0, 0, 0]}>
          <mesh position={[0, 0, -0.7]}>
            <boxGeometry args={[0.02, 0.01, 1.4]} />
            <meshStandardMaterial color="#d4af37" metalness={0.8} roughness={0.2} />
          </mesh>
        </mesh>
      </group>

      {/* --- SAPPHIRE CRYSTAL GLASS COVER --- */}
      <mesh position={[0, 0.33, 0]}>
        <cylinderGeometry args={[1.92, 1.92, 0.08, 64]} />
        <meshPhysicalMaterial
          color="#ffffff"
          transmission={0.92}
          opacity={1}
          transparent={true}
          roughness={0.05}
          ior={1.7}
          reflectivity={0.9}
          clearcoat={1.0}
          clearcoatRoughness={0.05}
        />
      </mesh>

      {/* --- CROWN & SIDE PUSHERS --- */}
      <mesh position={[2.1, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.22, 0.22, 0.25, 32]} />
        <meshStandardMaterial
          color={caseMat.color}
          metalness={caseMat.metalness}
          roughness={caseMat.roughness}
        />
      </mesh>
      <mesh position={[1.98, 0, 0.8]} rotation={[0, -0.4, Math.PI / 2]}>
        <cylinderGeometry args={[0.14, 0.14, 0.2, 32]} />
        <meshStandardMaterial color={caseMat.color} metalness={caseMat.metalness} />
      </mesh>

      {/* --- STRAPS (TOP & BOTTOM) --- */}
      {strapType === 'Metal Bracelet' ? (
        // Segmented Metal Link Bracelet
        <group>
          {Array.from({ length: 8 }).map((_, i) => (
            <React.Fragment key={`link-${i}`}>
              {/* Top Link */}
              <mesh position={[0, -0.05 - i * 0.03, -2.2 - i * 0.45]} castShadow>
                <boxGeometry args={[1.7 - i * 0.04, 0.2, 0.4]} />
                <meshStandardMaterial
                  color={strapMat.color}
                  metalness={strapMat.metalness}
                  roughness={strapMat.roughness}
                />
              </mesh>
              {/* Bottom Link */}
              <mesh position={[0, -0.05 - i * 0.03, 2.2 + i * 0.45]} castShadow>
                <boxGeometry args={[1.7 - i * 0.04, 0.2, 0.4]} />
                <meshStandardMaterial
                  color={strapMat.color}
                  metalness={strapMat.metalness}
                  roughness={strapMat.roughness}
                />
              </mesh>
            </React.Fragment>
          ))}
        </group>
      ) : (
        // Curved Leather/Rubber Strap
        <group>
          {/* Top Strap Piece */}
          <mesh position={[0, -0.05, -3.4]} rotation={[0.15, 0, 0]} castShadow>
            <boxGeometry args={[1.65, 0.22, 2.8]} />
            <meshStandardMaterial
              color={strapMat.color}
              roughness={strapMat.roughness}
              metalness={strapMat.metalness}
            />
          </mesh>
          {/* Bottom Strap Piece */}
          <mesh position={[0, -0.05, 3.4]} rotation={[-0.15, 0, 0]} castShadow>
            <boxGeometry args={[1.65, 0.22, 2.8]} />
            <meshStandardMaterial
              color={strapMat.color}
              roughness={strapMat.roughness}
              metalness={strapMat.metalness}
            />
          </mesh>
        </group>
      )}
    </group>
  );
};
