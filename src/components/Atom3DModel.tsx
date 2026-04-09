import React, { useRef, useState, useMemo, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Sphere, Text, Line, Points, PointMaterial } from '@react-three/drei';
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

interface NucleusParticle {
  id: string;
  type: 'proton' | 'neutron';
  position: [number, number, number];
  color: string;
}

interface ElectronCloud {
  id: string;
  shell: number;
  subshell: string;
  electrons: number;
  radius: number;
  color: string;
  opacity: number;
}

interface Atom3DModelProps {
  element?: Element;
  className?: string;
}

// Nucleus Component with Protons and Neutrons
const Nucleus: React.FC<{ atomicNumber: number; massNumber: number }> = ({ atomicNumber, massNumber }) => {
  const meshRef = useRef<any>(null);
  
  // Calculate protons and neutrons
  const neutrons = massNumber - atomicNumber;
  
  // Generate nucleus structure
  const nucleusStructure = useMemo(() => {
    const particles: NucleusParticle[] = [];
    const totalParticles = atomicNumber + neutrons;
    
    // Create a roughly spherical arrangement
    const layers = Math.ceil(Math.cbrt(totalParticles));
    let particleIndex = 0;
    
    for (let layer = 0; layer < layers; layer++) {
      const layerRadius = layer * 0.15;
      const particlesInLayer = Math.min(
        Math.floor((layer + 1) * (layer + 1) * 4),
        totalParticles - particleIndex
      );
      
      for (let i = 0; i < particlesInLayer; i++) {
        const angle = (i / particlesInLayer) * Math.PI * 2;
        const height = (Math.random() - 0.5) * layerRadius * 2;
        const radius = layerRadius * Math.sqrt(Math.random());
        
        particles.push({
          id: `particle-${particleIndex}`,
          type: particleIndex < atomicNumber ? 'proton' : 'neutron',
          position: [
            Math.cos(angle) * radius,
            height,
            Math.sin(angle) * radius
          ] as [number, number, number],
          color: particleIndex < atomicNumber ? '#ff6b6b' : '#4ecdc4'
        });
        
        particleIndex++;
      }
    }
    
    return particles;
  }, [atomicNumber, neutrons]);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.003;
      meshRef.current.rotation.x += 0.001;
    }
  });

  return (
    <group ref={meshRef}>
      {nucleusStructure.map(particle => (
        <Sphere
          key={particle.id}
          position={particle.position}
          args={[0.08, 16, 16]}
        >
          <meshStandardMaterial
            color={particle.color}
            emissive={particle.color}
            emissiveIntensity={0.3}
            metalness={0.8}
            roughness={0.2}
          />
        </Sphere>
      ))}
    </group>
  );
};

// Individual Electron Particle Component
const ElectronParticle: React.FC<{ position: [number, number, number]; color: string }> = ({ position, color }) => {
  return (
    <Sphere position={position} args={[0.04, 8, 8]}>
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.8}
      />
    </Sphere>
  );
};

// Electron Cloud Component
const ElectronCloud: React.FC<{ element: Element }> = ({ element }) => {
  const meshRef = useRef<any>(null);
  const [time, setTime] = useState(0);
  
  // Generate electron cloud structure based on electron configuration
  const electronClouds = useMemo(() => {
    const clouds: ElectronCloud[] = [];
    const config = element.electronConfiguration;
    
    // Parse electron configuration to determine shells and subshells
    const shellPattern = /(\d+)([spdf])/g;
    const matches = config.match(shellPattern) || [];
    
    matches.forEach((match, index) => {
      const shellMatch = match.match(/(\d+)([spdf])/);
      if (shellMatch) {
        const shell = parseInt(shellMatch[1]);
        const subshell = shellMatch[2];
        
        // Determine number of electrons in this subshell
        const electronCount = Math.min(
          subshell === 's' ? 2 : subshell === 'p' ? 6 : subshell === 'd' ? 10 : 14,
          element.number - clouds.reduce((sum, c) => sum + c.electrons, 0)
        );
        
        if (electronCount > 0) {
          clouds.push({
            id: `cloud-${index}`,
            shell,
            subshell,
            electrons: electronCount,
            radius: shell * 0.8,
            color: shell === 1 ? '#60a5fa' : shell === 2 ? '#34d399' : shell === 3 ? '#fbbf24' : '#f87171',
            opacity: 0.3 - shell * 0.05
          });
        }
      }
    });
    
    return clouds;
  }, [element]);

  useFrame((state, delta) => {
    setTime(prev => prev + delta);
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.002;
    }
  });

  
  return (
    <group ref={meshRef}>
      {electronClouds.map(cloud => (
        <group key={cloud.id}>
          {/* Orbital shell */}
          <Line
            points={[
              new THREE.Vector3(cloud.radius, 0, 0),
              new THREE.Vector3(0, cloud.radius, 0),
              new THREE.Vector3(-cloud.radius, 0, 0),
              new THREE.Vector3(0, -cloud.radius, 0),
              new THREE.Vector3(cloud.radius, 0, 0)
            ]}
            color={cloud.color}
            lineWidth={1}
            opacity={cloud.opacity}
          />
          
          {/* Electron cloud particles - using stable spheres instead of Points */}
          {Array.from({ length: Math.min(cloud.electrons * 20, 100) }, (_, i) => {
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.random() * Math.PI;
            const r = cloud.radius * (0.8 + Math.random() * 0.4);
            
            return (
              <Sphere
                key={`${cloud.id}-cloud-particle-${i}`}
                position={[
                  r * Math.sin(phi) * Math.cos(theta),
                  r * Math.sin(phi) * Math.sin(theta),
                  r * Math.cos(phi)
                ]}
                args={[0.015, 8, 8]}
              >
                <meshStandardMaterial
                  color={cloud.color}
                  transparent
                  opacity={cloud.opacity * 2}
                />
              </Sphere>
            );
          })}
          
          {/* Individual electrons */}
          {Array.from({ length: cloud.electrons }, (_, i) => {
            const angle = (i / cloud.electrons) * Math.PI * 2;
            const speed = 2 + Math.random();
            
            return (
              <ElectronParticle
                key={`${cloud.id}-electron-${i}`}
                position={[
                  Math.cos(time * speed + angle) * cloud.radius,
                  Math.sin(time * speed * 0.5 + angle) * cloud.radius * 0.3,
                  Math.sin(time * speed + angle) * cloud.radius
                ]}
                color={cloud.color}
              />
            );
          })}
        </group>
      ))}
    </group>
  );
};

// Atomic Bonds Visualization
const AtomicBonds: React.FC<{ element: Element; showBonds: boolean }> = ({ element, showBonds }) => {
  // Generate hypothetical bonds based on element properties
  const bonds = useMemo(() => {
    const bondCount = Math.min(element.group || 1, 4); // Max 4 bonds
    const bondsArray = [];
    
    for (let i = 0; i < bondCount; i++) {
      const angle = (i / bondCount) * Math.PI * 2;
      bondsArray.push({
        id: `bond-${i}`,
        start: [0, 0, 0] as [number, number, number],
        end: [
          Math.cos(angle) * 2,
          Math.sin(angle) * 0.5,
          Math.sin(angle) * 2
        ] as [number, number, number]
      });
    }
    
    return bondsArray;
  }, [element]);

  if (!showBonds) return null;

  return (
    <group>
      {bonds.map(bond => (
        <Line
          key={bond.id}
          points={[new THREE.Vector3(...bond.start), new THREE.Vector3(...bond.end)]}
          color="#ffffff"
          lineWidth={2}
          opacity={0.6}
        />
      ))}
    </group>
  );
};


// Main 3D Atom Model Component
const Atom3DModel: React.FC<Atom3DModelProps> = ({ element, className = "" }) => {
  const [selectedElement, setSelectedElement] = useState<Element>(element || elementsData[5]); // Default to Carbon
  const [showNucleus, setShowNucleus] = useState(true);
  const [showElectrons, setShowElectrons] = useState(true);
  const [showBonds, setShowBonds] = useState(false);
  const [rotationSpeed, setRotationSpeed] = useState(1);
  const [zoomLevel, setZoomLevel] = useState(5);
  
  // Calculate mass number (simplified)
  const massNumber = Math.round(selectedElement.mass);

  // All 118 elements for selection
  const allElements = elementsData;
  
  // Filter elements based on search
  const [searchTerm, setSearchTerm] = useState('');
  const filteredElements = allElements.filter(elem => 
    elem.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    elem.symbol.toLowerCase().includes(searchTerm.toLowerCase()) ||
    elem.number.toString().includes(searchTerm)
  );
  
  // Group elements by period for better organization
  const elementsByPeriod = useMemo(() => {
    const grouped: { [key: number]: Element[] } = {};
    filteredElements.forEach(elem => {
      if (!grouped[elem.period]) {
        grouped[elem.period] = [];
      }
      grouped[elem.period].push(elem);
    });
    return grouped;
  }, [filteredElements, selectedElement.number]);

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 ${className}`}>
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
        <span className="text-3xl mr-3">{'\u269b\ufe0f'}</span>
        3D Atom Model
      </h2>
      
      {/* Element Selection */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Select Element (All 118 Elements)
        </label>
        
        {/* Search Input */}
        <div className="mb-4">
          <input
            type="text"
            placeholder="Search elements by name, symbol, or atomic number..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        
        {/* Elements by Period */}
        <div className="max-h-96 overflow-y-auto space-y-4">
          {Object.entries(elementsByPeriod)
            .sort(([a], [b]) => parseInt(a) - parseInt(b))
            .map(([period, elements]) => (
              <div key={period} className="border-l-4 border-blue-500 pl-4">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                  Period {period}
                </h4>
                <div className="grid grid-cols-6 sm:grid-cols-8 md:grid-cols-10 lg:grid-cols-12 gap-1">
                  {elements.map(elem => (
                    <button
                      key={elem.number}
                      onClick={() => setSelectedElement(elem)}
                      className={`px-1 py-1 rounded text-xs font-medium transition-colors ${
                        selectedElement.number === elem.number
                          ? 'bg-blue-500 text-white'
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                      }`}
                      title={`${elem.name} (${elem.symbol}) - Atomic Number: ${elem.number}`}
                    >
                      <div className="font-bold text-xs">{elem.symbol}</div>
                      <div className="text-xs">{elem.number}</div>
                    </button>
                  ))}
                </div>
              </div>
            ))}
        </div>
        
        {/* Results Summary */}
        <div className="mt-4 text-sm text-gray-600 dark:text-gray-400">
          Showing {filteredElements.length} of {allElements.length} elements
        </div>
      </div>

      {/* Element Information */}
      <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white">{selectedElement.name}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">{selectedElement.symbol}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Atomic Number</p>
            <p className="font-bold text-gray-900 dark:text-white">{selectedElement.number}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Mass Number</p>
            <p className="font-bold text-gray-900 dark:text-white">{massNumber}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Electron Config</p>
            <p className="font-mono text-xs text-gray-900 dark:text-white">{selectedElement.electronConfiguration}</p>
          </div>
        </div>
      </div>

      {/* 3D Visualization */}
      <div className="bg-gray-900 rounded-lg overflow-hidden mb-6" style={{ height: '500px' }}>
        <Canvas
          camera={{ position: [0, 0, zoomLevel], fov: 60 }}
          style={{ background: 'linear-gradient(to bottom, #0f172a, #1e293b)' }}
        >
          <ambientLight intensity={0.3} />
          <pointLight position={[10, 10, 10]} intensity={0.8} />
          <pointLight position={[-10, -10, -10]} intensity={0.4} />
          <directionalLight position={[5, 5, 5]} intensity={0.5} />
          
          {/* 3D Atom Model */}
          <group rotation={[0, 0, 0]}>
            {showNucleus && <Nucleus atomicNumber={selectedElement.number} massNumber={massNumber} />}
            {showElectrons && <ElectronCloud element={selectedElement} />}
            <AtomicBonds element={selectedElement} showBonds={showBonds} />
          </group>
          
          {/* Element Label */}
          <Text
            position={[0, -3, 0]}
            fontSize={0.5}
            color="white"
            anchorX="center"
            anchorY="middle"
          >
            {selectedElement.symbol} ({selectedElement.number})
          </Text>
          
          <OrbitControls
            enablePan={true}
            enableZoom={true}
            enableRotate={true}
            minDistance={2}
            maxDistance={15}
            autoRotate={rotationSpeed > 0}
            autoRotateSpeed={rotationSpeed}
          />
        </Canvas>
      </div>

      {/* Interactive Controls */}
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
            <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Display Options</h4>
            <div className="space-y-2">
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={showNucleus}
                  onChange={(e) => setShowNucleus(e.target.checked)}
                  className="rounded text-blue-500"
                />
                <span className="text-sm text-gray-700 dark:text-gray-300">Show Nucleus</span>
              </label>
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={showElectrons}
                  onChange={(e) => setShowElectrons(e.target.checked)}
                  className="rounded text-blue-500"
                />
                <span className="text-sm text-gray-700 dark:text-gray-300">Show Electrons</span>
              </label>
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={showBonds}
                  onChange={(e) => setShowBonds(e.target.checked)}
                  className="rounded text-blue-500"
                />
                <span className="text-sm text-gray-700 dark:text-gray-300">Show Bonds</span>
              </label>
            </div>
          </div>
          
          <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
            <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Animation</h4>
            <div className="space-y-2">
              <div>
                <label className="text-sm text-gray-700 dark:text-gray-300">Rotation Speed</label>
                <input
                  type="range"
                  min="0"
                  max="3"
                  step="0.1"
                  value={rotationSpeed}
                  onChange={(e) => setRotationSpeed(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>
              <div>
                <label className="text-sm text-gray-700 dark:text-gray-300">Zoom Level</label>
                <input
                  type="range"
                  min="2"
                  max="10"
                  step="0.5"
                  value={zoomLevel}
                  onChange={(e) => setZoomLevel(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>
          </div>
          
          <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
            <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Atomic Properties</h4>
            <div className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Category:</span>
                <span className="text-gray-900 dark:text-white">{selectedElement.category}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Period:</span>
                <span className="text-gray-900 dark:text-white">{selectedElement.period}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Group:</span>
                <span className="text-gray-900 dark:text-white">{selectedElement.group}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">State:</span>
                <span className="text-gray-900 dark:text-white">
                  {selectedElement.boilingPoint > 25 ? 'Gas' : 'Liquid/Solid'}
                </span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Controls Info */}
        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
          <h4 className="font-semibold text-blue-900 dark:text-blue-300 mb-2">Interactive Controls</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-sm text-blue-800 dark:text-blue-200">
            <div>Click and drag to rotate the atom</div>
            <div>Scroll to zoom in/out</div>
            <div>Right-click and drag to pan</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Atom3DModel;
