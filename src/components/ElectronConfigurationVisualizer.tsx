import React, { useRef, useState, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, Line, Text } from '@react-three/drei';
import * as THREE from 'three';
import elementsData from '../data/elements.json';

interface Element {
  number: number;
  symbol: string;
  name: string;
  mass: number;
  category: string;
  electronConfiguration: string;
  boilingPoint: number;
  meltingPoint: number;
  uses: string;
  description: string;
  period: number;
  group: number;
}

interface ElectronShell {
  n: number; // Principal quantum number (K=1, L=2, M=3, N=4, O=5, P=6, Q=7)
  electrons: number;
  maxElectrons: number;
  radius: number;
  subshells: { type: string; electrons: number; maxElectrons: number }[];
}

interface Electron {
  id: string;
  shell: number;
  subshell: string;
  angle: number;
  speed: number;
  orbitRadius: number;
  color: string;
  verticalOffset: number;
}

interface ElectronConfigurationVisualizerProps {
  element?: Element;
  className?: string;
}

interface SelectedElement {
  number?: number;
  atomicNumber?: number;
  symbol: string;
  name: string;
  electronConfiguration: string;
}

// Nucleus Component
const Nucleus: React.FC<{ position: [number, number, number]; atomicNumber: number }> = ({ position, atomicNumber }) => {
  const meshRef = useRef<any>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.005;
    }
  });

  const nucleusSize = Math.min(0.3 + atomicNumber * 0.01, 0.8);
  const color = atomicNumber <= 2 ? '#ff6b6b' : 
                atomicNumber <= 10 ? '#4ecdc4' : 
                atomicNumber <= 18 ? '#45b7d1' : '#96ceb4';

  return (
    <Sphere ref={meshRef} position={position} args={[nucleusSize, 32, 32]}>
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.3} />
    </Sphere>
  );
};

// Electron Component
const ElectronParticle: React.FC<{ electron: Electron; time: number }> = ({ electron, time }) => {
  const meshRef = useRef<any>(null);
  
  useFrame(() => {
    if (meshRef.current) {
      const angle = electron.angle + time * electron.speed;
      meshRef.current.position.x = Math.cos(angle) * electron.orbitRadius;
      meshRef.current.position.z = Math.sin(angle) * electron.orbitRadius;
      meshRef.current.position.y = Math.sin(angle * 2) * 0.2; // Add vertical oscillation
    }
  });

  return (
    <Sphere ref={meshRef} args={[0.08, 16, 16]}>
      <meshStandardMaterial color={electron.color} emissive={electron.color} emissiveIntensity={0.8} />
    </Sphere>
  );
};

// Orbital Shell Component
const OrbitalShell: React.FC<{ shell: ElectronShell; opacity?: number }> = ({ shell, opacity = 0.3 }) => {
  const points = useMemo(() => {
    const pts = [];
    const segments = 64;
    for (let i = 0; i <= segments; i++) {
      const angle = (i / segments) * Math.PI * 2;
      pts.push(new THREE.Vector3(
        Math.cos(angle) * shell.radius,
        0,
        Math.sin(angle) * shell.radius
      ));
    }
    return pts;
  }, [shell.radius]);

  return (
    <Line
      points={points}
      color="#60a5fa"
      lineWidth={1}
      opacity={opacity}
    />
  );
};

// 3D Orbital Subshells (s, p, d, f) for all 7 shells
const OrbitalSubshells: React.FC<{ shell: number; electrons: number }> = ({ shell, electrons }) => {
  const radius = shell * 1.5;
  
  if (shell === 1) {
    // K shell - only s orbital
    return <OrbitalShell shell={{ n: shell, electrons, maxElectrons: 2, radius, subshells: [{ type: 's', electrons, maxElectrons: 2 }] }} />;
  }
  
  if (shell === 2) {
    // L shell - s and p orbitals
    return (
      <group>
        <OrbitalShell shell={{ n: shell, electrons, maxElectrons: 2, radius, subshells: [{ type: 's', electrons: Math.min(electrons, 2), maxElectrons: 2 }] }} />
        {electrons > 2 && (
          <>
            <group rotation={[0, 0, Math.PI / 2]}>
              <OrbitalShell shell={{ n: shell, electrons, maxElectrons: 6, radius: radius * 1.2, subshells: [{ type: 'p', electrons: electrons - 2, maxElectrons: 6 }] }} opacity={0.2} />
            </group>
            <group rotation={[0, 0, Math.PI / 4]}>
              <OrbitalShell shell={{ n: shell, electrons, maxElectrons: 6, radius: radius * 1.2, subshells: [{ type: 'p', electrons: electrons - 2, maxElectrons: 6 }] }} opacity={0.2} />
            </group>
          </>
        )}
      </group>
    );
  }
  
  if (shell === 3) {
    // M shell - s, p, and d orbitals
    return (
      <group>
        <OrbitalShell shell={{ n: shell, electrons, maxElectrons: 2, radius, subshells: [{ type: 's', electrons: Math.min(electrons, 2), maxElectrons: 2 }] }} />
        {electrons > 2 && (
          <>
            <group rotation={[0, Math.PI / 3, 0]}>
              <OrbitalShell shell={{ n: shell, electrons, maxElectrons: 6, radius: radius * 1.1, subshells: [{ type: 'p', electrons: Math.min(electrons - 2, 6), maxElectrons: 6 }] }} opacity={0.2} />
            </group>
            <group rotation={[0, -Math.PI / 3, 0]}>
              <OrbitalShell shell={{ n: shell, electrons, maxElectrons: 6, radius: radius * 1.1, subshells: [{ type: 'p', electrons: Math.min(electrons - 2, 6), maxElectrons: 6 }] }} opacity={0.2} />
            </group>
          </>
        )}
        {electrons > 8 && (
          <group rotation={[Math.PI / 2, 0, 0]}>
            <OrbitalShell shell={{ n: shell, electrons, maxElectrons: 10, radius: radius * 1.3, subshells: [{ type: 'd', electrons: electrons - 8, maxElectrons: 10 }] }} opacity={0.15} />
          </group>
        )}
      </group>
    );
  }
  
  // Higher shells (N, O, P, Q) - simplified representation
  if (shell >= 4 && shell <= 7) {
    return (
      <group>
        <OrbitalShell shell={{ n: shell, electrons, maxElectrons: 2, radius, subshells: [{ type: 's', electrons: Math.min(electrons, 2), maxElectrons: 2 }] }} />
        {electrons > 2 && shell >= 5 && (
          <group rotation={[0, Math.PI / 4, 0]}>
            <OrbitalShell shell={{ n: shell, electrons, maxElectrons: 6, radius: radius * 1.1, subshells: [{ type: 'p', electrons: Math.min(electrons - 2, 6), maxElectrons: 6 }] }} opacity={0.2} />
          </group>
        )}
        {electrons > 8 && shell >= 6 && (
          <group rotation={[Math.PI / 3, 0, 0]}>
            <OrbitalShell shell={{ n: shell, electrons, maxElectrons: 10, radius: radius * 1.2, subshells: [{ type: 'd', electrons: Math.min(electrons - 8, 10), maxElectrons: 10 }] }} opacity={0.15} />
          </group>
        )}
        {electrons > 18 && shell === 7 && (
          <group rotation={[0, 0, Math.PI / 3]}>
            <OrbitalShell shell={{ n: shell, electrons, maxElectrons: 14, radius: radius * 1.4, subshells: [{ type: 'f', electrons: electrons - 18, maxElectrons: 14 }] }} opacity={0.1} />
          </group>
        )}
      </group>
    );
  }
  
  return null;
};

// Main Atom Component
const Atom: React.FC<{ electrons: Electron[]; atomicNumber: number }> = ({ electrons, atomicNumber }) => {
  const [time, setTime] = useState(0);
  
  useFrame((state, delta) => {
    setTime(prev => prev + delta);
  });

  // Group electrons by shell
  const electronsByShell = useMemo(() => {
    const grouped: { [key: number]: Electron[] } = {};
    electrons.forEach(electron => {
      if (!grouped[electron.shell]) {
        grouped[electron.shell] = [];
      }
      grouped[electron.shell].push(electron);
    });
    return grouped;
  }, [electrons]);

  return (
    <group>
      <Nucleus position={[0, 0, 0]} atomicNumber={atomicNumber} />
      
      {/* Render orbital shells */}
      {Object.keys(electronsByShell).map(shellNum => {
        const shell = parseInt(shellNum);
        const shellElectrons = electronsByShell[shell];
        return (
          <OrbitalSubshells 
            key={shell} 
            shell={shell} 
            electrons={shellElectrons.length} 
          />
        );
      })}
      
      {/* Render electrons */}
      {electrons.map(electron => (
        <ElectronParticle key={electron.id} electron={electron} time={time} />
      ))}
    </group>
  );
};

// Helper function to generate electron configuration for all 118 elements
const generateElectronConfiguration = (atomicNumber: number): Electron[] => {
  const electrons: Electron[] = [];
  const shellCapacities = [2, 8, 18, 32, 32, 18, 8]; // K, L, M, N, O, P, Q shells
  const shellColors = ['#60a5fa', '#34d399', '#fbbf24', '#f87171', '#a78bfa', '#fb923c', '#06b6d4'];
  const shellSpeeds = [2, 1.5, 1, 0.8, 0.6, 0.5, 0.4];
  
  let remainingElectrons = atomicNumber;
  let electronId = 0;
  
  for (let shell = 1; shell <= 7 && remainingElectrons > 0; shell++) {
    const capacity = shellCapacities[shell - 1];
    const electronsInShell = Math.min(remainingElectrons, capacity);
    const radius = shell * 1.5;
    
    // Distribute electrons in subshells (s, p, d, f)
    const subshellCapacities = [2, 6, 10, 14]; // s, p, d, f
    let shellElectronsRemaining = electronsInShell;
    let subshellIndex = 0;
    
    while (shellElectronsRemaining > 0 && subshellIndex < subshellCapacities.length) {
      const subshellCapacity = Math.min(subshellCapacities[subshellIndex], shellElectronsRemaining);
      const subshellType = ['s', 'p', 'd', 'f'][subshellIndex];
      
      for (let i = 0; i < subshellCapacity; i++) {
        const baseAngle = (i / subshellCapacity) * Math.PI * 2;
        const subshellOffset = subshellIndex * Math.PI / 4; // Offset different subshells
        
        electrons.push({
          id: `electron-${electronId++}`,
          shell,
          subshell: subshellType,
          angle: baseAngle + subshellOffset,
          speed: shellSpeeds[shell - 1] * (1 + Math.random() * 0.2),
          orbitRadius: radius + subshellIndex * 0.3, // Slightly different radii for different subshells
          color: shellColors[shell - 1],
          verticalOffset: subshellIndex * 0.2 // Vertical offset for 3D effect
        });
      }
      
      shellElectronsRemaining -= subshellCapacity;
      subshellIndex++;
    }
    
    remainingElectrons -= electronsInShell;
  }
  
  return electrons;
};

// Helper function to get electron configuration string
const getElectronConfigurationString = (atomicNumber: number): string => {
  const configurations: { [key: number]: string } = {
    1: "1s¹",
    2: "1s²",
    3: "1s² 2s¹",
    4: "1s² 2s²",
    5: "1s² 2s² 2p¹",
    6: "1s² 2s² 2p²",
    7: "1s² 2s² 2p³",
    8: "1s² 2s² 2p³",
    9: "1s² 2s² 2p³",
    10: "1s² 2s² 2p³",
    11: "1s² 2s² 2p³ 3s¹",
    12: "1s² 2s² 2p³ 3s²",
    13: "1s² 2s² 2p³ 3s² 3p¹",
    14: "1s² 2s² 2p³ 3s² 3p²",
    15: "1s² 2s² 2p³ 3s² 3p³",
    16: "1s² 2s² 2p³ 3s² 3p³",
    17: "1s² 2s² 2p³ 3s² 3p³",
    18: "1s² 2s² 2p³ 3s² 3p³"
  };
  
  return configurations[atomicNumber] || "Complex configuration";
};

const ElectronConfigurationVisualizer: React.FC<ElectronConfigurationVisualizerProps> = ({ 
  element, 
  className = "" 
}) => {
  const [selectedElement, setSelectedElement] = useState<SelectedElement>(element || {
    atomicNumber: 6, // Carbon by default
    symbol: "C",
    name: "Carbon",
    electronConfiguration: "1s² 2s² 2p²"
  });

    const electrons = useMemo(() => 
    generateElectronConfiguration(selectedElement.number || selectedElement.atomicNumber), 
    [selectedElement.number || selectedElement.atomicNumber]
  );

  const [searchTerm, setSearchTerm] = useState('');
  
  // Convert all elements to SelectedElement format
  const allElements: SelectedElement[] = elementsData.map(elem => ({
    atomicNumber: elem.number,
    symbol: elem.symbol,
    name: elem.name,
    electronConfiguration: elem.electronConfiguration
  }));
  
  // Filter elements based on search
  const filteredElements = allElements.filter(elem => 
    elem.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    elem.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
    elem.atomicNumber.toString().includes(searchTerm)
  );

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 ${className}`}>
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
        Electron Configuration Visualizer
      </h2>
      
      {/* Element Selection */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Select Element (Search by name, symbol, or atomic number)
        </label>
        
        {/* Search Input */}
        <div className="mb-4">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search elements..."
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        
        {/* Elements Grid */}
        <div className="max-h-64 overflow-y-auto">
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2">
            {filteredElements.slice(0, 50).map(elem => (
              <button
                key={elem.atomicNumber}
                onClick={() => setSelectedElement(elem)}
                className={`px-2 py-1 rounded-lg font-medium transition-colors text-xs ${
                  (selectedElement.number || selectedElement.atomicNumber) === elem.atomicNumber
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                <div className="font-bold">{elem.symbol}</div>
                <div className="text-xs">{elem.atomicNumber}</div>
              </button>
            ))}
          </div>
          {filteredElements.length > 50 && (
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
              Showing 50 of {filteredElements.length} results. Refine search for more specific results.
            </p>
          )}
        </div>
      </div>

      {/* Element Info */}
      <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              {selectedElement.name} ({selectedElement.symbol})
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Atomic Number: {selectedElement.number || selectedElement.atomicNumber}
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Electron Configuration
            </p>
            <p className="text-lg font-mono text-blue-600 dark:text-blue-400">
              {selectedElement.electronConfiguration}
            </p>
          </div>
        </div>
      </div>

      {/* 3D Visualization */}
      <div className="bg-gray-900 rounded-lg overflow-hidden" style={{ height: '500px' }}>
        <Canvas camera={{ position: [0, 5, 10], fov: 60 }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} />
          <pointLight position={[-10, -10, -10]} intensity={0.5} />
          
          <Atom electrons={electrons} atomicNumber={selectedElement.number || selectedElement.atomicNumber} />
          
          <OrbitControls 
            enablePan={true}
            enableZoom={true}
            enableRotate={true}
            minDistance={3}
            maxDistance={20}
          />
          
          {/* Shell Labels */}
          <Text
            position={[0, 0.5, 0]}
            fontSize={0.3}
            color="white"
            anchorX="center"
            anchorY="middle"
          >
            K
          </Text>
          <Text
            position={[0, 0.5, 3]}
            fontSize={0.3}
            color="white"
            anchorX="center"
            anchorY="middle"
          >
            L
          </Text>
          <Text
            position={[0, 0.5, 4.5]}
            fontSize={0.3}
            color="white"
            anchorX="center"
            anchorY="middle"
          >
            M
          </Text>
          <Text
            position={[0, 0.5, 6]}
            fontSize={0.3}
            color="white"
            anchorX="center"
            anchorY="middle"
          >
            N
          </Text>
          <Text
            position={[0, 0.5, 7.5]}
            fontSize={0.3}
            color="white"
            anchorX="center"
            anchorY="middle"
          >
            O
          </Text>
          <Text
            position={[0, 0.5, 9]}
            fontSize={0.3}
            color="white"
            anchorX="center"
            anchorY="middle"
          >
            P
          </Text>
          <Text
            position={[0, 0.5, 10.5]}
            fontSize={0.3}
            color="white"
            anchorX="center"
            anchorY="middle"
          >
            Q
          </Text>
        </Canvas>
      </div>

      {/* Legend */}
      <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4">
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 rounded-full bg-blue-400"></div>
          <span className="text-sm text-gray-700 dark:text-gray-300">K (n=1)</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 rounded-full bg-green-400"></div>
          <span className="text-sm text-gray-700 dark:text-gray-300">L (n=2)</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 rounded-full bg-yellow-400"></div>
          <span className="text-sm text-gray-700 dark:text-gray-300">M (n=3)</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 rounded-full bg-red-400"></div>
          <span className="text-sm text-gray-700 dark:text-gray-300">N (n=4)</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 rounded-full bg-purple-400"></div>
          <span className="text-sm text-gray-700 dark:text-gray-300">O (n=5)</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 rounded-full bg-orange-400"></div>
          <span className="text-sm text-gray-700 dark:text-gray-300">P (n=6)</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 rounded-full bg-cyan-400"></div>
          <span className="text-sm text-gray-700 dark:text-gray-300">Q (n=7)</span>
        </div>
      </div>

      {/* Controls Info */}
      <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
        <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Interactive Controls</h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm text-gray-600 dark:text-gray-400">
          <div>Click and drag to rotate</div>
          <div>Scroll to zoom in/out</div>
          <div>Right-click and drag to pan</div>
        </div>
      </div>
    </div>
  );
};

export default ElectronConfigurationVisualizer;
