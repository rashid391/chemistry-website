import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FlaskConical, Play, Pause, RotateCcw, Plus, Minus, Atom, Zap } from 'lucide-react';

interface Molecule {
  id: string;
  formula: string;
  color: string;
  count: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
}

interface Reaction {
  id: string;
  name: string;
  equation: string;
  reactants: Molecule[];
  products: Molecule[];
  description: string;
  energyChange: 'exothermic' | 'endothermic';
}

const ReactionSimulator: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const [selectedReaction, setSelectedReaction] = useState<Reaction | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [reactionProgress, setReactionProgress] = useState(0);
  const [showEquation, setShowEquation] = useState(true);

  const reactions: Reaction[] = [
    {
      id: 'combustion',
      name: 'Combustion of Methane',
      equation: 'CH4 + 2O2 -> CO2 + 2H2O',
      reactants: [
        { id: 'ch4', formula: 'CH4', color: '#8B4513', count: 1, x: 0, y: 0, vx: 0, vy: 0 },
        { id: 'o2', formula: 'O2', color: '#FF0000', count: 2, x: 0, y: 0, vx: 0, vy: 0 }
      ],
      products: [
        { id: 'co2', formula: 'CO2', color: '#808080', count: 1, x: 0, y: 0, vx: 0, vy: 0 },
        { id: 'h2o', formula: 'H2O', color: '#0000FF', count: 2, x: 0, y: 0, vx: 0, vy: 0 }
      ],
      description: 'Methane burns in oxygen to produce carbon dioxide and water',
      energyChange: 'exothermic'
    },
    {
      id: 'synthesis',
      name: 'Ammonia Synthesis',
      equation: 'N2 + 3H2 -> 2NH3',
      reactants: [
        { id: 'n2', formula: 'N2', color: '#000080', count: 1, x: 0, y: 0, vx: 0, vy: 0 },
        { id: 'h2', formula: 'H2', color: '#C0C0C0', count: 3, x: 0, y: 0, vx: 0, vy: 0 }
      ],
      products: [
        { id: 'nh3', formula: 'NH3', color: '#008080', count: 2, x: 0, y: 0, vx: 0, vy: 0 }
      ],
      description: 'Nitrogen and hydrogen combine to form ammonia',
      energyChange: 'exothermic'
    },
    {
      id: 'neutralization',
      name: 'Acid-Base Neutralization',
      equation: 'HCl + NaOH -> NaCl + H2O',
      reactants: [
        { id: 'hcl', formula: 'HCl', color: '#FFD700', count: 1, x: 0, y: 0, vx: 0, vy: 0 },
        { id: 'naoh', formula: 'NaOH', color: '#FF69B4', count: 1, x: 0, y: 0, vx: 0, vy: 0 }
      ],
      products: [
        { id: 'nacl', formula: 'NaCl', color: '#FFFFFF', count: 1, x: 0, y: 0, vx: 0, vy: 0 },
        { id: 'h2o', formula: 'H2O', color: '#0000FF', count: 1, x: 0, y: 0, vx: 0, vy: 0 }
      ],
      description: 'Hydrochloric acid reacts with sodium hydroxide to form salt and water',
      energyChange: 'exothermic'
    },
    {
      id: 'decomposition',
      name: 'Water Decomposition',
      equation: '2H2O -> 2H2 + O2',
      reactants: [
        { id: 'h2o', formula: 'H2O', color: '#0000FF', count: 2, x: 0, y: 0, vx: 0, vy: 0 }
      ],
      products: [
        { id: 'h2', formula: 'H2', color: '#C0C0C0', count: 2, x: 0, y: 0, vx: 0, vy: 0 },
        { id: 'o2', formula: 'O2', color: '#FF0000', count: 1, x: 0, y: 0, vx: 0, vy: 0 }
      ],
      description: 'Water decomposes into hydrogen and oxygen (electrolysis)',
      energyChange: 'endothermic'
    }
  ];

  const [molecules, setMolecules] = useState<Molecule[]>([]);

  useEffect(() => {
    if (selectedReaction) {
      initializeMolecules();
    }
  }, [selectedReaction]);

  const initializeMolecules = () => {
    if (!selectedReaction || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const newMolecules: Molecule[] = [];

    // Initialize reactants
    selectedReaction.reactants.forEach((reactant) => {
      for (let i = 0; i < reactant.count; i++) {
        newMolecules.push({
          ...reactant,
          x: Math.random() * (canvas.width / 2 - 100) + 50,
          y: Math.random() * (canvas.height - 100) + 50,
          vx: (Math.random() - 0.5) * 2,
          vy: (Math.random() - 0.5) * 2
        });
      }
    });

    setMolecules(newMolecules);
    setReactionProgress(0);
  };

  const animate = () => {
    if (!canvasRef.current || !selectedReaction) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d')!;
    
    // Clear canvas
    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw reaction zone
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2, 0);
    ctx.lineTo(canvas.width / 2, canvas.height);
    ctx.stroke();
    ctx.setLineDash([]);

    // Labels
    ctx.fillStyle = '#ffffff';
    ctx.font = '14px Arial';
    ctx.fillText('Reactants', 50, 30);
    ctx.fillText('Products', canvas.width - 100, 30);

    // Update and draw molecules
    const updatedMolecules = molecules.map((molecule) => {
      let newX = molecule.x;
      let newY = molecule.y;
      let newVx = molecule.vx;
      let newVy = molecule.vy;

      if (isPlaying) {
        // Add some random movement
        newVx += (Math.random() - 0.5) * 0.5;
        newVy += (Math.random() - 0.5) * 0.5;

        // Apply velocity
        newX += newVx;
        newY += newVy;

        // Bounce off walls
        if (newX <= 20 || newX >= canvas.width - 20) newVx = -newVx;
        if (newY <= 20 || newY >= canvas.height - 20) newVy = -newVy;

        // Keep within bounds
        newX = Math.max(20, Math.min(canvas.width - 20, newX));
        newY = Math.max(20, Math.min(canvas.height - 20, newY));

        // Move towards center if reaction is progressing
        if (reactionProgress > 0.3) {
          const centerX = canvas.width / 2;
          const moveSpeed = 0.5 * (reactionProgress / 100);
          if (molecule.x < centerX) {
            newX += moveSpeed;
          } else {
            newX -= moveSpeed;
          }
        }
      }

      // Draw molecule
      ctx.fillStyle = molecule.color;
      ctx.beginPath();
      ctx.arc(newX, newY, 8, 0, Math.PI * 2);
      ctx.fill();

      // Draw molecule label
      ctx.fillStyle = '#ffffff';
      ctx.font = '10px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(molecule.formula, newX, newY - 12);

      return { ...molecule, x: newX, y: newY, vx: newVx, vy: newVy };
    });

    setMolecules(updatedMolecules);

    // Update reaction progress
    if (isPlaying && reactionProgress < 100) {
      setReactionProgress(prev => Math.min(prev + 0.5, 100));
    }

    // Draw energy indicator
    if (selectedReaction.energyChange === 'exothermic') {
      ctx.fillStyle = 'rgba(255, 0, 0, 0.3)';
      ctx.fillRect(0, canvas.height - 30, canvas.width, 30);
      ctx.fillStyle = '#ffffff';
      ctx.font = '12px Arial';
      ctx.fillText('Exothermic Reaction (Heat Released)', 10, canvas.height - 10);
    } else {
      ctx.fillStyle = 'rgba(0, 0, 255, 0.3)';
      ctx.fillRect(0, canvas.height - 30, canvas.width, 30);
      ctx.fillStyle = '#ffffff';
      ctx.font = '12px Arial';
      ctx.fillText('Endothermic Reaction (Heat Absorbed)', 10, canvas.height - 10);
    }

    animationRef.current = requestAnimationFrame(animate);
  };

  useEffect(() => {
    if (selectedReaction) {
      animate();
    }

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [molecules, isPlaying, reactionProgress, selectedReaction]);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleReset = () => {
    setIsPlaying(false);
    setReactionProgress(0);
    initializeMolecules();
  };

  const handleReactionSelect = (reaction: Reaction) => {
    setSelectedReaction(reaction);
    setIsPlaying(false);
    setReactionProgress(0);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
          <FlaskConical className="w-6 h-6 mr-2" />
          Chemical Reaction Simulator
        </h2>
        
        {/* Reaction Selection */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
          {reactions.map((reaction) => (
            <button
              key={reaction.id}
              onClick={() => handleReactionSelect(reaction)}
              className={`p-3 rounded-lg border-2 transition-all ${
                selectedReaction?.id === reaction.id
                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                  : 'border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500'
              }`}
            >
              <h3 className="font-semibold text-gray-900 dark:text-white text-sm">
                {reaction.name}
              </h3>
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                {reaction.equation}
              </p>
            </button>
          ))}
        </div>

        {selectedReaction && (
          <div className="space-y-4">
            {/* Simulation Canvas */}
            <div className="relative">
              <canvas
                ref={canvasRef}
                width={800}
                height={400}
                className="w-full border border-gray-300 dark:border-gray-600 rounded-lg"
              />
              
              {/* Equation Display */}
              {showEquation && (
                <div className="absolute top-4 left-4 bg-black bg-opacity-50 text-white px-3 py-2 rounded-lg">
                  <p className="text-sm font-mono">{selectedReaction.equation}</p>
                </div>
              )}

              {/* Progress Bar */}
              <div className="absolute bottom-4 left-4 right-4">
                <div className="bg-black bg-opacity-50 rounded-lg p-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white text-sm">Reaction Progress</span>
                    <span className="text-white text-sm">{Math.round(reactionProgress)}%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${reactionProgress}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-between">
              <div className="flex space-x-2">
                <button
                  onClick={handlePlayPause}
                  className="flex items-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  <span>{isPlaying ? 'Pause' : 'Play'}</span>
                </button>
                
                <button
                  onClick={handleReset}
                  className="flex items-center space-x-2 px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Reset</span>
                </button>
              </div>

              <button
                onClick={() => setShowEquation(!showEquation)}
                className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
              >
                {showEquation ? 'Hide' : 'Show'} Equation
              </button>
            </div>

            {/* Reaction Info */}
            <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                {selectedReaction.name}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                {selectedReaction.description}
              </p>
              <div className="flex items-center space-x-4 text-sm">
                <div className="flex items-center space-x-1">
                  <Zap className="w-4 h-4" />
                  <span className={selectedReaction.energyChange === 'exothermic' ? 'text-red-600' : 'text-blue-600'}>
                    {selectedReaction.energyChange === 'exothermic' ? 'Exothermic' : 'Endothermic'}
                  </span>
                </div>
                <div className="flex items-center space-x-1">
                  <Atom className="w-4 h-4" />
                  <span className="text-gray-600 dark:text-gray-400">
                    {selectedReaction.reactants.reduce((sum, r) => sum + r.count, 0)} reactants
                  </span>
                </div>
                <div className="flex items-center space-x-1">
                  <Atom className="w-4 h-4" />
                  <span className="text-gray-600 dark:text-gray-400">
                    {selectedReaction.products.reduce((sum, p) => sum + p.count, 0)} products
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReactionSimulator;
