import { useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, Float, PresentationControls, ContactShadows, Html } from '@react-three/drei';
import * as THREE from 'three';

function LaptopModel(props: any) {
    const group = useRef<THREE.Group>(null);
    // Note: In a real implementation, we would load a gitlf model here.
    // For this prototype, we'll build a geometric abstraction of a laptop.

    return (
        <group ref={group} {...props}>
             {/* Base */}
            <mesh position={[0, -0.5, 0]}>
                <boxGeometry args={[3, 0.2, 2]} />
                <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.2} />
            </mesh>

            {/* Screen Hinge Group */}
            <group position={[0, -0.4, -1]} rotation={[0.4, 0, 0]}>
                {/* Screen Frame */}
                <mesh position={[0, 1, 0]}>
                    <boxGeometry args={[3, 2, 0.1]} />
                    <meshStandardMaterial color="#0a0a0a" metalness={0.9} roughness={0.2} />
                </mesh>
                
                {/* Screen Display (Emissive) */}
                <mesh position={[0, 1, 0.06]}>
                    <planeGeometry args={[2.8, 1.8]} />
                    <meshBasicMaterial color="#000">
                         {/* We can use an Html overlay here for "Real" UI */}
                    </meshBasicMaterial>
                </mesh>
                
                {/* Simulated UI Content */}
                <Html transform position={[0, 1, 0.07]} rotation={[0, 0, 0]} scale={0.2}>
                    <div className="w-[800px] h-[500px] bg-black/90 p-8 rounded-xl border border-cyan-500/30 overflow-hidden flex flex-col gap-4">
                        <div className="h-8 bg-white/10 rounded-full w-full flex items-center px-4 gap-2">
                            <div className="w-3 h-3 rounded-full bg-red-500" />
                            <div className="w-3 h-3 rounded-full bg-yellow-500" />
                            <div className="w-3 h-3 rounded-full bg-green-500" />
                        </div>
                        <div className="flex gap-4 h-full">
                            <div className="w-1/3 bg-white/5 rounded-lg p-4 font-mono text-xs text-green-400">
                                {`> INITIALIZING CORE...
> CONNECTING TO GEMINI...
> AGENT SWARM ACTIVE.
> READY.`}
                            </div>
                            <div className="flex-1 bg-white/5 rounded-lg p-4 font-mono text-xs text-gray-300">
                                {`function Antigravity() {
  return (
    <OS>
       <Superintelligence />
    </OS>
  );
}`}
                            </div>
                        </div>
                    </div>
                </Html>
            </group>
        </group>
    );
}

export default function FloatingLaptop() {
  return (
    <div className="w-full h-[600px] absolute inset-0 z-0">
      <Canvas camera={{ position: [0, 0, 10], fov: 45 }}>
        <Environment preset="city" />
        <ambientLight intensity={0.5} />
        <PresentationControls global rotation={[0.13, 0.1, 0]} polar={[-0.4, 0.2]} azimuth={[-1, 0.75]} snap>
          <Float rotationIntensity={0.4}>
              <LaptopModel />
          </Float>
        </PresentationControls>
        <ContactShadows position={[0, -2.5, 0]} opacity={0.4} scale={20} blur={2.5} far={4} />
      </Canvas>
    </div>
  );
}
