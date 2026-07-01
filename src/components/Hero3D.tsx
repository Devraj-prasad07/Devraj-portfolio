"use client";

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Line, Grid } from '@react-three/drei';
import * as THREE from 'three';
import { useTheme } from 'next-themes';

function ScatterPlot() {
  const group = useRef<THREE.Group>(null);
  const { resolvedTheme } = useTheme();
  
  const pointCount = 50;
  
  // Generate data points that trend upwards
  const data = useMemo(() => {
    return Array.from({ length: pointCount }).map((_, i) => {
      const x = (i - pointCount / 2) * 0.5; // Spread along X
      // Base trend + random noise
      const trendY = (i * 0.15) - 2; 
      const y = trendY + (Math.random() - 0.5) * 5;
      const z = (Math.random() - 0.5) * 8; // Depth variance
      
      const isCyan = Math.random() > 0.3;
      const color = resolvedTheme === 'light' 
        ? (isCyan ? "#0891b2" : "#d97706") 
        : (isCyan ? "#06b6d4" : "#f59e0b");

      return { 
        pos: new THREE.Vector3(x, Math.max(-1.9, y), z), // Don't go below the floor (-2)
        trendY: Math.max(-1.9, trendY),
        color, 
        baseY: Math.max(-1.9, y),
        offset: Math.random() * Math.PI * 2 
      };
    });
  }, [resolvedTheme]);

  // Generate a smooth trend curve passing through the center of the data
  const curvePoints = useMemo(() => {
    return data.map(d => new THREE.Vector3(d.pos.x, d.trendY, 0));
  }, [data]);
  
  const curve = useMemo(() => new THREE.CatmullRomCurve3(curvePoints), [curvePoints]);
  const smoothCurvePoints = useMemo(() => curve.getPoints(100), [curve]);

  useFrame((state) => {
    if (!group.current) return;
    const time = state.clock.getElapsedTime();
    
    // Smooth Parallax mouse rotation
    const targetRotationY = state.pointer.x * 0.25;
    const targetRotationX = state.pointer.y * -0.15;
    group.current.rotation.y += (targetRotationY - group.current.rotation.y) * 0.05;
    group.current.rotation.x += (targetRotationX - group.current.rotation.x) * 0.05;

    // Gently float the data points up and down
    group.current.children.forEach((child) => {
      if (child.userData.isDataGroup) {
        const d = data[child.userData.index];
        const newY = d.baseY + Math.sin(time * 1.5 + d.offset) * 0.3;
        
        // Update the sphere position
        const sphere = child.children[0];
        sphere.position.y = newY;
        
        // Update the drop line vertices to stretch with the sphere
        const line = child.children[1] as any; // The Line component wraps a mesh/geometry
        if (line && line.geometry) {
          const positions = line.geometry.attributes.position.array;
          positions[1] = newY; // Update the Y coordinate of the top point of the line
          line.geometry.attributes.position.needsUpdate = true;
        }
      }
    });
  });

  return (
    <group ref={group} position={[0, -1, 0]}>
      {/* 3D Grid / Cartesian Floor */}
      <Grid 
        position={[0, -2, 0]} 
        args={[40, 40]} 
        cellSize={1} 
        cellThickness={1} 
        cellColor={resolvedTheme === 'light' ? '#cbd5e1' : '#27272a'} 
        sectionSize={5} 
        sectionThickness={1.5} 
        sectionColor={resolvedTheme === 'light' ? '#94a3b8' : '#3f3f46'} 
        fadeDistance={25} 
      />

      {/* The Central Trend Line */}
      <Line 
        points={smoothCurvePoints} 
        color={resolvedTheme === 'light' ? "#0f172a" : "#f8fafc"} 
        lineWidth={4} 
        transparent 
        opacity={0.8} 
      />

      {/* Data Points and their Drop Lines */}
      {data.map((d, i) => (
        <group key={i} userData={{ isDataGroup: true, index: i }}>
          {/* Data Sphere */}
          <mesh position={[d.pos.x, d.pos.y, d.pos.z]}>
            <sphereGeometry args={[0.12, 16, 16]} />
            <meshStandardMaterial 
              color={d.color} 
              emissive={d.color} 
              emissiveIntensity={resolvedTheme === 'light' ? 0.4 : 1.5} 
              roughness={0.2} 
            />
          </mesh>
          
          {/* Drop Line connecting the point to the floor */}
          <line>
            <bufferGeometry>
              <bufferAttribute
                attach="attributes-position"
                args={[new Float32Array([d.pos.x, d.pos.y, d.pos.z, d.pos.x, -2, d.pos.z]), 3]}
              />
            </bufferGeometry>
            <lineBasicMaterial color={d.color} transparent opacity={0.4} />
          </line>
        </group>
      ))}
    </group>
  );
}

export default function Hero3D() {
  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none opacity-90">
      <Canvas camera={{ position: [0, 3, 14], fov: 45 }} dpr={[1, 2]}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 10]} intensity={1.5} />
        <pointLight position={[-10, 5, -5]} intensity={1} color="#06b6d4" />
        <ScatterPlot />
      </Canvas>
    </div>
  );
}
