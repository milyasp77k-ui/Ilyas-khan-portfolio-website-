'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

function ContributionBlock({ position, height, color }: { position: [number, number, number], height: number, color: string }) {
  const meshRef = useRef<THREE.Mesh>(null);

  return (
    <mesh position={[position[0], height / 2, position[2]]} ref={meshRef}>
      <boxGeometry args={[0.8, height, 0.8]} />
      <meshStandardMaterial 
        color={color} 
        emissive={color}
        emissiveIntensity={0.5}
        roughness={0.2}
        metalness={0.8}
      />
    </mesh>
  );
}

function GraphScene() {
  const groupRef = useRef<THREE.Group>(null);

  // Generate 20x7 grid (approx 5 months)
  const blocks = useMemo(() => {
    const data = [];
    const cols = 20;
    const rows = 7;
    for (let x = 0; x < cols; x++) {
      for (let z = 0; z < rows; z++) {
        const intensity = Math.random();
        const height = intensity * 4 + 0.2;
        let color = '#1e293b'; // empty
        if (intensity > 0.8) color = '#8b5cf6'; // violet (high)
        else if (intensity > 0.5) color = '#6366f1'; // indigo (medium)
        else if (intensity > 0.2) color = '#312e81'; // dark indigo (low)
        
        data.push({
          position: [x - cols / 2, 0, z - rows / 2] as [number, number, number],
          height,
          color
        });
      }
    }
    return data;
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {blocks.map((block, i) => (
        <ContributionBlock key={i} {...block} />
      ))}
      
      {/* Floor Glow */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]}>
        <planeGeometry args={[30, 20]} />
        <meshStandardMaterial color="#000" metalness={1} roughness={0.1} />
      </mesh>
    </group>
  );
}

export default function GithubGraph() {
  return (
    <section className="relative w-full bg-slate-950 py-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-violet-400">Activity</p>
          <h2 className="text-4xl font-black text-white sm:text-5xl lg:text-6xl">
            Coding <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">Metrics</span>
          </h2>
          <p className="mt-6 text-slate-400 max-w-xl mx-auto italic">
            &quot;Every block represents a breakthrough, every commit a step forward.&quot;
          </p>
        </div>

        <div className="relative h-[350px] sm:h-[500px] w-full rounded-3xl border border-white/5 bg-slate-900/20 backdrop-blur-sm overflow-hidden">
          <Canvas camera={{ position: [15, 12, 15], fov: 45 }}>
            <color attach="background" args={['#020617']} />
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} intensity={1} color="#8b5cf6" />
            <pointLight position={[-10, 10, -10]} intensity={1} color="#6366f1" />
            <spotLight position={[0, 20, 0]} angle={0.3} penumbra={1} intensity={2} castShadow />
            
            <GraphScene />
            <OrbitControls 
              enableZoom={false} 
              enablePan={false}
              minPolarAngle={Math.PI / 4}
              maxPolarAngle={Math.PI / 2.2}
            />
          </Canvas>

          {/* Overlay UI */}
          <div className="absolute bottom-8 left-8 p-4 rounded-xl border border-white/10 bg-black/40 backdrop-blur-md">
            <div className="flex items-center gap-4">
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Total Commits</span>
                <span className="text-2xl font-black text-white">2,482</span>
              </div>
              <div className="h-8 w-px bg-white/10" />
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Active Streak</span>
                <span className="text-2xl font-black text-emerald-400">142 Days</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Glows */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-violet-600/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-600/5 rounded-full blur-[120px] pointer-events-none" />
    </section>
  );
}
