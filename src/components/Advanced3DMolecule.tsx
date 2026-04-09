import React, { useRef, useState, useMemo, Suspense } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import { OrbitControls, Text, Box, Sphere } from '@react-three/drei';
import * as THREE from 'three';
import { motion } from 'framer-motion';

interface Atom3DProps {
  position: [number, number, number];
  element: string;
  color: string;
  scale?: number;
}

interface Bond3DProps {
  start: [number, number, number];
  end: [number, number, number];
  color?: string;
  thickness?: number;
}

interface MoleculeData {
  atoms: Array<{
    element: string;
    position: [number, number, number];
    color: string;
  }>;
  bonds: Array<{
    start: [number, number, number];
    end: [number, number, number];
    order: number;
  }>;
}

// Atom component
const Atom3D: React.FC<Atom3DProps> = ({ position, element, color, scale = 1 }) => {
  const meshRef = useRef<any>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      // Gentle floating animation
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + position[0]) * 0.1;
      // Rotation animation
      meshRef.current.rotation.y += 0.01;
    }
  });

  return (
    <group position={position}>
      <Sphere
        ref={meshRef}
        args={[0.3 * scale, 32, 32]}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <meshStandardMaterial 
          color={color} 
          emissive={hovered ? color : '#000000'}
          emissiveIntensity={hovered ? 0.3 : 0}
          metalness={0.4}
          roughness={0.3}
        />
      </Sphere>
      <Text
        position={[0, 0.5 * scale, 0]}
        fontSize={0.2}
        color="white"
        anchorX="center"
        anchorY="middle"
      >
        {element}
      </Text>
    </group>
  );
};

// Bond component
const Bond3D: React.FC<Bond3DProps> = ({ start, end, color = '#ffffff', thickness = 0.1 }) => {
  const meshRef = useRef<any>(null);

  const bondGeometry = useMemo(() => {
    const direction = new THREE.Vector3(...end).sub(new THREE.Vector3(...start));
    const length = direction.length();
    const center = new THREE.Vector3(...start).add(direction.clone().multiplyScalar(0.5));
    
    const geometry = new THREE.CylinderGeometry(thickness, thickness, length, 8);
    geometry.translate(0, length / 2, 0);
    geometry.rotateX(Math.PI / 2);
    
    return { geometry, center, direction: direction.normalize() };
  }, [start, end, thickness]);

  return (
    <mesh
      ref={meshRef}
      position={bondGeometry.center}
      quaternion={new THREE.Quaternion().setFromUnitVectors(
        new THREE.Vector3(0, 1, 0),
        bondGeometry.direction
      )}
      geometry={bondGeometry.geometry}
    >
      <meshStandardMaterial color={color} metalness={0.5} roughness={0.2} />
    </mesh>
  );
};

// Molecule component
const Molecule3D: React.FC<{ data: MoleculeData; autoRotate?: boolean }> = ({ 
  data, 
  autoRotate = true 
}) => {
  const groupRef = useRef<any>(null);

  useFrame((state) => {
    if (groupRef.current && autoRotate) {
      groupRef.current.rotation.y += 0.005;
    }
  });

  return (
    <group ref={groupRef}>
      {data.atoms.map((atom, index) => (
        <Atom3D
          key={`atom-${index}`}
          position={atom.position}
          element={atom.element}
          color={atom.color}
        />
      ))}
      {data.bonds.map((bond, index) => (
        <Bond3D
          key={`bond-${index}`}
          start={bond.start}
          end={bond.end}
          thickness={bond.order === 2 ? 0.15 : 0.1}
          color={bond.order === 2 ? '#ff6b6b' : '#ffffff'}
        />
      ))}
    </group>
  );
};

// Main Advanced 3D Molecule Component
const Advanced3DMolecule: React.FC<{
  moleculeType: 'water' | 'methane' | 'ammonia' | 'carbon_dioxide' | 'benzene';
  autoRotate?: boolean;
  showControls?: boolean;
  className?: string;
}> = ({ 
  moleculeType, 
  autoRotate = true, 
  showControls = true,
  className = '' 
}) => {
  const [isLoading, setIsLoading] = useState(true);

  // Molecule data
  const molecules: Record<string, MoleculeData> = {
    water: {
      atoms: [
        { element: 'O', position: [0, 0, 0], color: '#ff0000' },
        { element: 'H', position: [0.957, 0, 0], color: '#ffffff' },
        { element: 'H', position: [-0.239, 0.927, 0], color: '#ffffff' }
      ],
      bonds: [
        { start: [0, 0, 0], end: [0.957, 0, 0], order: 1 },
        { start: [0, 0, 0], end: [-0.239, 0.927, 0], order: 1 }
      ]
    },
    methane: {
      atoms: [
        { element: 'C', position: [0, 0, 0], color: '#333333' },
        { element: 'H', position: [0.629, 0.629, 0.629], color: '#ffffff' },
        { element: 'H', position: [-0.629, -0.629, 0.629], color: '#ffffff' },
        { element: 'H', position: [-0.629, 0.629, -0.629], color: '#ffffff' },
        { element: 'H', position: [0.629, -0.629, -0.629], color: '#ffffff' }
      ],
      bonds: [
        { start: [0, 0, 0], end: [0.629, 0.629, 0.629], order: 1 },
        { start: [0, 0, 0], end: [-0.629, -0.629, 0.629], order: 1 },
        { start: [0, 0, 0], end: [-0.629, 0.629, -0.629], order: 1 },
        { start: [0, 0, 0], end: [0.629, -0.629, -0.629], order: 1 }
      ]
    },
    ammonia: {
      atoms: [
        { element: 'N', position: [0, 0, 0], color: '#0000ff' },
        { element: 'H', position: [0.473, 0, 0.819], color: '#ffffff' },
        { element: 'H', position: [-0.236, -0.409, -0.819], color: '#ffffff' },
        { element: 'H', position: [-0.236, 0.409, -0.819], color: '#ffffff' }
      ],
      bonds: [
        { start: [0, 0, 0], end: [0.473, 0, 0.819], order: 1 },
        { start: [0, 0, 0], end: [-0.236, -0.409, -0.819], order: 1 },
        { start: [0, 0, 0], end: [-0.236, 0.409, -0.819], order: 1 }
      ]
    },
    carbon_dioxide: {
      atoms: [
        { element: 'C', position: [0, 0, 0], color: '#333333' },
        { element: 'O', position: [1.16, 0, 0], color: '#ff0000' },
        { element: 'O', position: [-1.16, 0, 0], color: '#ff0000' }
      ],
      bonds: [
        { start: [0, 0, 0], end: [1.16, 0, 0], order: 2 },
        { start: [0, 0, 0], end: [-1.16, 0, 0], order: 2 }
      ]
    },
    benzene: {
      atoms: [
        { element: 'C', position: [1.4, 0, 0], color: '#333333' },
        { element: 'C', position: [0.7, 1.21, 0], color: '#333333' },
        { element: 'C', position: [-0.7, 1.21, 0], color: '#333333' },
        { element: 'C', position: [-1.4, 0, 0], color: '#333333' },
        { element: 'C', position: [-0.7, -1.21, 0], color: '#333333' },
        { element: 'C', position: [0.7, -1.21, 0], color: '#333333' },
        { element: 'H', position: [2.48, 0, 0], color: '#ffffff' },
        { element: 'H', position: [1.24, 2.14, 0], color: '#ffffff' },
        { element: 'H', position: [-1.24, 2.14, 0], color: '#ffffff' },
        { element: 'H', position: [-2.48, 0, 0], color: '#ffffff' },
        { element: 'H', position: [-1.24, -2.14, 0], color: '#ffffff' },
        { element: 'H', position: [1.24, -2.14, 0], color: '#ffffff' }
      ],
      bonds: [
        { start: [1.4, 0, 0], end: [0.7, 1.21, 0], order: 1 },
        { start: [0.7, 1.21, 0], end: [-0.7, 1.21, 0], order: 2 },
        { start: [-0.7, 1.21, 0], end: [-1.4, 0, 0], order: 1 },
        { start: [-1.4, 0, 0], end: [-0.7, -1.21, 0], order: 2 },
        { start: [-0.7, -1.21, 0], end: [0.7, -1.21, 0], order: 1 },
        { start: [0.7, -1.21, 0], end: [1.4, 0, 0], order: 2 },
        { start: [1.4, 0, 0], end: [2.48, 0, 0], order: 1 },
        { start: [0.7, 1.21, 0], end: [1.24, 2.14, 0], order: 1 },
        { start: [-0.7, 1.21, 0], end: [-1.24, 2.14, 0], order: 1 },
        { start: [-1.4, 0, 0], end: [-2.48, 0, 0], order: 1 },
        { start: [-0.7, -1.21, 0], end: [-1.24, -2.14, 0], order: 1 },
        { start: [0.7, -1.21, 0], end: [1.24, -2.14, 0], order: 1 }
      ]
    }
  };

  const moleculeData = molecules[moleculeType];

  React.useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, [moleculeType]);

  if (isLoading) {
    return (
      <div className={`w-full h-96 flex items-center justify-center bg-gray-100 dark:bg-gray-800 rounded-lg ${className}`}>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className={`w-full h-96 bg-gray-900 dark:bg-gray-950 rounded-lg overflow-hidden ${className}`}
    >
      <Canvas
        camera={{ position: [0, 0, 5], fov: 60 }}
        style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <pointLight position={[-10, -10, -5]} intensity={0.5} />
        
        <Suspense fallback={null}>
          <Molecule3D data={moleculeData} autoRotate={autoRotate} />
          
          {showControls && (
            <OrbitControls
              enablePan={true}
              enableZoom={true}
              enableRotate={true}
              minDistance={2}
              maxDistance={10}
              autoRotate={autoRotate}
              autoRotateSpeed={1}
            />
          )}
        </Suspense>
      </Canvas>
      
      {/* Molecule info overlay */}
      <div className="absolute top-4 left-4 bg-black bg-opacity-50 text-white p-3 rounded-lg">
        <h3 className="font-bold text-lg capitalize">{moleculeType.replace('_', ' ')}</h3>
        <p className="text-sm opacity-80">
          {moleculeData.atoms.length} atoms, {moleculeData.bonds.length} bonds
        </p>
      </div>
    </motion.div>
  );
};

export default Advanced3DMolecule;
