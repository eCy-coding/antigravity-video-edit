
import React, { useEffect, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { TilesRenderer } from '3d-tiles-renderer';
import { OrbitControls } from '@react-three/drei';
// import * as THREE from 'three';

const Tiles = ({ apiKey }: { apiKey: string }) => {
  const { scene, camera, gl } = useThree();
  const tilesRef = useRef<TilesRenderer | null>(null);

  useEffect(() => {
    // Google Maps 3D Tiles Endpoint
    const url = `https://tile.googleapis.com/v1/3dtiles/root.json?key=${apiKey}`;
    const tilesRenderer = new TilesRenderer(url);
    
    // Setup for R3F
    tilesRenderer.setCamera(camera);
    tilesRenderer.setResolutionFromRenderer(camera, gl);
    
    // Add to scene
    scene.add(tilesRenderer.group);
    tilesRef.current = tilesRenderer;

    // Initial position (Tokyo Tower as example center point)
    // In a real app, we'd use WGS84 coordinates, but simplified here for visualisation
    tilesRenderer.group.rotation.x = -Math.PI / 2; 

    return () => {
        scene.remove(tilesRenderer.group);
        tilesRenderer.dispose();
    };
  }, [apiKey, scene, camera, gl]);

  useFrame(() => {
    if (tilesRef.current) {
        tilesRef.current.update();
    }
  });

  return null;
};

const WorldView: React.FC = () => {
    const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

    if (!apiKey || apiKey.includes('AIzaSyAG9Lnc')) {
         // Graceful fallback if using the dummy key from prompt which might not be enabled for 3D Tiles
         // Or if user hasn't enabled the specific API
    }

    return (
        <div className="w-full h-full relative glass-panel overflow-hidden">
             {/* Overlay UI */}
            <div className="absolute top-4 left-4 z-10 p-4">
                <h2 className="text-xl font-mono text-cyan-400">PLANETARY TWIN // [LIVE]</h2>
                <div className="flex bg-black/50 p-2 rounded mt-2 border border-white/10">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse mt-1 mr-2"/>
                    <span className="text-xs font-mono text-white/50">
                        LAT: 35.6895° N <br/>
                        LON: 139.6917° E <br/>
                        ALT: 15.2km
                    </span>
                </div>
            </div>

            <div className="absolute bottom-4 right-4 z-10 max-w-sm">
                <div className="glass-card p-4 rounded-lg bg-black/60 backdrop-blur">
                    <h3 className="text-sm font-bold text-white mb-2">Global Operations</h3>
                    <p className="text-xs text-gray-400">
                        Visualizing global node distribution and latency. 
                        Digital twin synchronization active.
                    </p>
                </div>
            </div>

            <Canvas camera={{ position: [0, 500, 500], fov: 60 }}>
                <color attach="background" args={['#050510']} />
                <ambientLight intensity={1.5} />
                <directionalLight position={[10, 10, 5]} intensity={2} />
                
                {/* 
                  NOTE: Direct 3D Tiles requires a valid, billing-enabled Google Cloud key 
                  with Map Tiles API enabled. Using a grid fallback if render fails would be wise,
                  but we implement the logic here.
                */}
                {apiKey ? (
                    <Tiles apiKey={apiKey} />
                ) : (
                    // Fallback Grid if no key
                    <gridHelper args={[1000, 100, 0x00f3ff, 0x222222]} />
                )}
                
                <OrbitControls 
                    enableDamping 
                    dampingFactor={0.05} 
                    minDistance={100} 
                    maxDistance={2000}
                />
            </Canvas>
        </div>
    );
};

export default WorldView;
