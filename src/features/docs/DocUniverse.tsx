import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars, Text, Float } from '@react-three/drei';
import { motion as motion3d } from 'framer-motion-3d';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Compass, BookOpen } from 'lucide-react';

interface DocNodeProps {
  position: [number, number, number];
  title: string;
  color: string;
  onClick: () => void;
}

const DocNode: React.FC<DocNodeProps> = ({ position, title, color, onClick }) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const mesh = useRef<any>(null);
  const [hovered, setHover] = useState(false);

  useFrame((state) => {
    if (mesh.current) {
        mesh.current.rotation.x = state.clock.getElapsedTime() * 0.2;
        mesh.current.rotation.y = state.clock.getElapsedTime() * 0.1;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
      <motion3d.group position={position} onClick={onClick} onPointerOver={() => setHover(true)} onPointerOut={() => setHover(false)}>
        <mesh ref={mesh}>
          <octahedronGeometry args={[0.8, 0]} />
          <meshStandardMaterial 
            color={hovered ? '#ffffff' : color} 
            emissive={color}
            emissiveIntensity={hovered ? 2 : 0.5}
            wireframe
          />
        </mesh>
         <mesh scale={1.2} visible={hovered}>
          <octahedronGeometry args={[0.8, 0]} />
          <meshBasicMaterial color={color} transparent opacity={0.1} />
        </mesh>
        <Text
          position={[0, -1.2, 0]}
          fontSize={0.3}
          color="white"
          anchorX="center"
          anchorY="middle"
          font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hjp-Ek-_EeA.woff"
        >
          {title}
        </Text>
      </motion3d.group>
    </Float>
  );
};

const DocUniverseScene: React.FC = () => {
  const [activeNode, setActiveNode] = useState<string | null>(null);

  const nodes = [
    { id: '1', title: 'Getting Started', pos: [0, 0, 0], color: '#00f3ff' },
    { id: '2', title: 'Architecture', pos: [-4, 2, -2], color: '#bd00ff' },
    { id: '3', title: 'API Reference', pos: [4, -1, -3], color: '#ff0055' },
    { id: '4', title: 'Guides', pos: [0, 4, -4], color: '#00ff88' },
     { id: '5', title: 'Deployment', pos: [-3, -3, 2], color: '#ffaa00' },
  ];

  return (
    <div className="w-full h-full relative bg-black/90 overflow-hidden">
        {/* UI Overlay */}
      <div className="absolute top-0 left-0 w-full p-4 z-10 flex justify-between items-start pointer-events-none">
         <div className="glass-panel p-3 rounded-lg pointer-events-auto flex items-center gap-2 text-cyan-400">
             <Compass size={18} />
             <span className="font-mono text-sm tracking-wider">KNOWLEDGE_UNIVERSE</span>
         </div>
         <div className="glass-panel p-2 rounded-lg pointer-events-auto">
             <Search className="text-white/50" size={18} />
         </div>
      </div>

       {/* Detailed View Overlay */}
       <AnimatePresence>
        {activeNode && (
            <motion.div 
               initial={{ x: '100%' }}
               animate={{ x: 0 }}
               exit={{ x: '100%' }}
               className="absolute top-0 right-0 w-1/3 h-full glass-panel z-20 border-l border-white/10 p-8 overflow-y-auto"
            >
                <button onClick={() => setActiveNode(null)} className="mb-6 text-white/50 hover:text-white">← Back to Universe</button>
                <h1 className="text-3xl font-thin text-white mb-2">{activeNode}</h1>
                <div className="w-10 h-1 bg-gradient-to-r from-cyan-500 to-purple-500 mb-8 rounded-full" />
                <p className="text-gray-400 leading-relaxed">
                    This is a placeholder for the documentation content. In a real implementation, 
                    this would fetch the markdown content for "{activeNode}" and render it using 
                    the new ArtifactRenderer.
                </p>
                <div className="mt-8 flex gap-4">
                     <div className="p-4 bg-white/5 rounded-lg border border-white/10 flex-1">
                         <BookOpen className="text-cyan-400 mb-2" />
                         <div className="text-xs text-gray-500">Read Time</div>
                         <div className="text-white">5 min</div>
                     </div>
                </div>
            </motion.div>
        )}
       </AnimatePresence>

      <Canvas camera={{ position: [0, 0, 10], fov: 60 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#00f3ff" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#ff0055" />
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        
        <group>
            {nodes.map((node) => (
            <DocNode 
                key={node.id}
                position={node.pos as [number, number, number]}
                title={node.title}
                color={node.color}
                onClick={() => setActiveNode(node.title)}
            />
            ))}
        </group>
        
        <OrbitControls enableZoom={true} enablePan={true} autoRotate={!activeNode} autoRotateSpeed={0.5} />
      </Canvas>
    </div>
  );
};

export default DocUniverseScene;
