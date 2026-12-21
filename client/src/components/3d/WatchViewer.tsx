import { supports3D, Preview } from './Preview';
import React, { Suspense, memo } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, ContactShadows } from '@react-three/drei';
import { WatchModel, WatchModelProps } from './WatchModel';

/**
 * Draco / KTX2 Compression Guidelines for Production Assets:
 * ---------------------------------------------------------------------
 * 1. Draco Geometry Compression:
 *    Run `gltf-pipeline -i watch.gltf -o watch-draco.glb -d`
 *    Reduces file size by up to 80% with zero loss in visual mesh fidelity.
 * 2. KTX2 GPU Texture Compression:
 *    Use `toktx --bcomp --genmipmap watch_texture.ktx2 watch_texture.png`
 *    Drastically reduces VRAM footprint on mobile devices.
 * 3. R3F GLTF Loader Integration:
 *    `useGLTF.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.6/')`
 */

export interface WatchViewerProps extends Omit<WatchModelProps, 'rotation'> {
  interactive?: boolean;
  cameraDistance?: number;
  className?: string;
  enableZoom?: boolean;
  minDistance?: number;
  maxDistance?: number;
  rotation?: [number, number, number];
  onCreatedCanvas?: (canvas: HTMLCanvasElement) => void;
}

export const WatchViewer: React.FC<WatchViewerProps> = memo(({
  caseMaterial = 'Stainless Steel',
  strapType = 'Metal Bracelet',
  dialColor = 'Onyx Black',
  autoRotate = true,
  interactive = true,
  cameraDistance = 8.5,
  className = 'w-full h-full min-h-[350px]',
  enableZoom = true,
  minDistance = 4,
  maxDistance = 14,
  scale = 1,
  rotation = [0.4, 0.5, 0] as [number, number, number],
  onCreatedCanvas,
}) => {
  return (
    <div className={`relative ${className}`}>
      {supports3D ? <Canvas
        dpr={[1, 1.5]} // Cap Device Pixel Ratio to prevent lag on 4K/Retina displays
        shadows={false} // Use soft ContactShadows for max 60FPS performance
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          preserveDrawingBuffer: true, // Required for canvas.toDataURL() live snapshot export
        }}
        onCreated={({ gl }) => {
          if (onCreatedCanvas) {
            onCreatedCanvas(gl.domElement);
          }
        }}
      >
        <PerspectiveCamera makeDefault position={[0, 3, cameraDistance]} fov={40} />

        {/* Optimized Studio Lighting Setup */}
        <ambientLight intensity={0.75} />
        <directionalLight position={[10, 15, 10]} intensity={1.6} color="#ffffff" />
        <directionalLight position={[-10, -10, -10]} intensity={0.4} color="#94a3b8" />
        <spotLight
          position={[0, 10, 0]}
          intensity={1.2}
          angle={0.6}
          penumbra={0.8}
          color="#d4af37"
        />

        <Suspense fallback={null}>
          <group position={[0, -0.2, 0]}>
            <WatchModel
              caseMaterial={caseMaterial}
              strapType={strapType}
              dialColor={dialColor}
              autoRotate={autoRotate}
              scale={scale}
              rotation={rotation}
            />
          </group>

          {/* Lightweight Soft Ground Contact Shadow */}
          <ContactShadows
            position={[0, -1.8, 0]}
            opacity={0.65}
            scale={10}
            blur={2.2}
            far={5}
            resolution={512} // Balanced performance & soft shadow fidelity
          />
        </Suspense>

        {supports3D && interactive && (
          <OrbitControls
            enablePan={false}
            enableZoom={enableZoom}
            minDistance={minDistance}
            maxDistance={maxDistance}
            rotateSpeed={0.6}
            zoomSpeed={0.8}
            dampingFactor={0.05}
          />
        )}
      </Canvas> : <Preview caseMaterial={caseMaterial} dialColor={dialColor} strapType={strapType} />}

      {/* Interactive Helper Overlay Badge */}
      {interactive && (
        <div className="absolute bottom-4 right-4 pointer-events-none text-[10px] tracking-widest uppercase text-gray-400 bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 shadow-lg">
          3D Interactive • Drag to Rotate
        </div>
      )}
    </div>
  );
});

WatchViewer.displayName = 'WatchViewer';

