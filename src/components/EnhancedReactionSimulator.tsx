import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FlaskConical, Play, Pause, RotateCcw, Plus, Minus, Atom, Zap, Beaker, Flame, Thermometer, Info } from 'lucide-react';
import { ChemicalReaction, Element, AnimatedMolecule } from '../types/reaction';
import { chemicalReactions, findReactionsByElements, getAllElements } from '../data/reactions';

const EnhancedReactionSimulator: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const [selectedElements, setSelectedElements] = useState<Element[]>([]);
  const [availableReactions, setAvailableReactions] = useState<ChemicalReaction[]>([]);
  const [selectedReaction, setSelectedReaction] = useState<ChemicalReaction | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [reactionProgress, setReactionProgress] = useState(0);
  const [animatedMolecules, setAnimatedMolecules] = useState<AnimatedMolecule[]>([]);
  const [showEquation, setShowEquation] = useState(true);
  const [showEnergyInfo, setShowEnergyInfo] = useState(true);
  
  const allElements = getAllElements();

  useEffect(() => {
    if (selectedElements.length > 0) {
      const elementSymbols = selectedElements.map(el => el.symbol);
      const reactions = findReactionsByElements(elementSymbols);
      setAvailableReactions(reactions);
    } else {
      setAvailableReactions([]);
    }
  }, [selectedElements]);

  useEffect(() => {
    if (selectedReaction) {
      initializeMolecules();
    }
  }, [selectedReaction]);

  const initializeMolecules = () => {
    if (!selectedReaction || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const molecules: AnimatedMolecule[] = [];
    let moleculeId = 0;

    // Initialize reactants on the left side
    selectedReaction.reactants.forEach((reactant) => {
      for (let i = 0; i < reactant.count; i++) {
        molecules.push({
          id: `reactant-${moleculeId++}`,
          formula: reactant.element.symbol,
          color: reactant.element.color,
          x: Math.random() * (canvas.width / 2 - 100) + 50,
          y: Math.random() * (canvas.height - 100) + 50,
          vx: (Math.random() - 0.5) * 2,
          vy: (Math.random() - 0.5) * 2,
          isReactant: true,
          opacity: 1
        });
      }
    });

    // Initialize products on the right side (initially hidden)
    selectedReaction.products.forEach((product) => {
      for (let i = 0; i < product.count; i++) {
        molecules.push({
          id: `product-${moleculeId++}`,
          formula: product.element.symbol,
          color: product.element.color,
          x: canvas.width + 100,
          y: Math.random() * (canvas.height - 100) + 50,
          vx: 0,
          vy: 0,
          targetX: Math.random() * (canvas.width / 2 - 100) + canvas.width / 2 + 50,
          targetY: Math.random() * (canvas.height - 100) + 50,
          isReactant: false,
          opacity: 0
        });
      }
    });

    setAnimatedMolecules(molecules);
    setReactionProgress(0);
  };

  const animate = () => {
    if (!canvasRef.current || !selectedReaction) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d')!;
    
    // Clear canvas with gradient background
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, 0);
    gradient.addColorStop(0, '#1a1a2e');
    gradient.addColorStop(0.5, '#16213e');
    gradient.addColorStop(1, '#1a1a2e');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw reaction zones
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);
    
    // Reactants zone
    ctx.beginPath();
    ctx.rect(10, 10, canvas.width / 2 - 20, canvas.height - 20);
    ctx.stroke();
    
    // Products zone
    ctx.beginPath();
    ctx.rect(canvas.width / 2 + 10, 10, canvas.width / 2 - 20, canvas.height - 20);
    ctx.stroke();
    
    ctx.setLineDash([]);

    // Labels
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 14px Arial';
    ctx.fillText('Reactants', 20, 30);
    ctx.fillText('Products', canvas.width / 2 + 20, 30);

    // Update and draw molecules
    const updatedMolecules = animatedMolecules.map((molecule) => {
      let newX = molecule.x;
      let newY = molecule.y;
      let newVx = molecule.vx;
      let newVy = molecule.vy;
      let newOpacity = molecule.opacity;

      if (isPlaying) {
        if (molecule.isReactant) {
          // Reactants move towards center as reaction progresses
          if (reactionProgress > 20) {
            const centerX = canvas.width / 2;
            const moveSpeed = 2 * (reactionProgress / 100);
            if (molecule.x < centerX) {
              newX += moveSpeed;
            }
            
            // Fade out reactants as reaction progresses
            if (reactionProgress > 50) {
              newOpacity = Math.max(0, 1 - (reactionProgress - 50) / 50);
            }
          }

          // Add random movement
          newVx += (Math.random() - 0.5) * 0.5;
          newVy += (Math.random() - 0.5) * 0.5;
          newX += newVx;
          newY += newVy;

          // Bounce off walls
          if (newX <= 20 || newX >= canvas.width / 2 - 20) newVx = -newVx;
          if (newY <= 20 || newY >= canvas.height - 20) newVy = -newVy;
        } else {
          // Products appear and move to their positions
          if (reactionProgress > 30) {
            if (molecule.x > canvas.width) {
              // Move products into view
              newX -= 5;
            } else if (molecule.targetX && molecule.targetY) {
              // Move to target position
              const dx = molecule.targetX - molecule.x;
              const dy = molecule.targetY - molecule.y;
              newX += dx * 0.05;
              newY += dy * 0.05;
              
              // Add small random movement
              newVx += (Math.random() - 0.5) * 0.2;
              newVy += (Math.random() - 0.5) * 0.2;
              newX += newVx;
              newY += newVy;
            }

            // Fade in products
            if (reactionProgress > 40) {
              newOpacity = Math.min(1, (reactionProgress - 40) / 60);
            }

            // Bounce off product zone walls
            if (newX <= canvas.width / 2 + 20 || newX >= canvas.width - 20) newVx = -newVx;
            if (newY <= 20 || newY >= canvas.height - 20) newVy = -newVy;
          }
        }

        // Keep within bounds
        newX = Math.max(20, Math.min(canvas.width - 20, newX));
        newY = Math.max(20, Math.min(canvas.height - 20, newY));
      }

      // Draw molecule with glow effect
      ctx.save();
      ctx.globalAlpha = newOpacity;
      
      // Glow
      ctx.shadowColor = molecule.color;
      ctx.shadowBlur = 10;
      
      // Molecule circle
      ctx.fillStyle = molecule.color;
      ctx.beginPath();
      ctx.arc(newX, newY, 12, 0, Math.PI * 2);
      ctx.fill();
      
      // Inner circle for depth
      ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
      ctx.beginPath();
      ctx.arc(newX - 3, newY - 3, 4, 0, Math.PI * 2);
      ctx.fill();
      
      ctx.restore();

      // Draw molecule label
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 10px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(molecule.formula, newX, newY - 15);

      return { ...molecule, x: newX, y: newY, vx: newVx, vy: newVy, opacity: newOpacity };
    });

    setAnimatedMolecules(updatedMolecules);

    // Update reaction progress
    if (isPlaying && reactionProgress < 100) {
      setReactionProgress(prev => Math.min(prev + 0.5, 100));
    }

    // Draw energy indicator
    if (showEnergyInfo) {
      const energyHeight = 40;
      const energyY = canvas.height - energyHeight;
      
      if (selectedReaction.energyChange === 'exothermic') {
        const gradient = ctx.createLinearGradient(0, energyY, 0, canvas.height);
        gradient.addColorStop(0, 'rgba(255, 0, 0, 0.1)');
        gradient.addColorStop(1, 'rgba(255, 0, 0, 0.4)');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, energyY, canvas.width, energyHeight);
        
        ctx.fillStyle = '#ff6b6b';
        ctx.font = 'bold 12px Arial';
        ctx.fillText(`Exothermic: ${selectedReaction.energyValue} kJ/mol released`, 10, canvas.height - 15);
        
        // Draw flame animation
        if (isPlaying && reactionProgress > 50) {
          const flameX = canvas.width - 50;
          const flameY = canvas.height - 20;
          const flameHeight = 15 + Math.sin(Date.now() / 100) * 5;
          
          ctx.fillStyle = '#ff6b6b';
          ctx.beginPath();
          ctx.moveTo(flameX, flameY);
          ctx.lineTo(flameX - 8, flameY + flameHeight);
          ctx.lineTo(flameX + 8, flameY + flameHeight);
          ctx.closePath();
          ctx.fill();
        }
      } else {
        const gradient = ctx.createLinearGradient(0, energyY, 0, canvas.height);
        gradient.addColorStop(0, 'rgba(0, 100, 255, 0.1)');
        gradient.addColorStop(1, 'rgba(0, 100, 255, 0.4)');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, energyY, canvas.width, energyHeight);
        
        ctx.fillStyle = '#4dabf7';
        ctx.font = 'bold 12px Arial';
        ctx.fillText(`Endothermic: ${selectedReaction.energyValue} kJ/mol absorbed`, 10, canvas.height - 15);
        
        // Draw cooling effect
        if (isPlaying && reactionProgress > 50) {
          const snowX = canvas.width - 50;
          const snowY = canvas.height - 20 + Math.sin(Date.now() / 200) * 3;
          
          ctx.fillStyle = '#e3f2fd';
          ctx.beginPath();
          ctx.arc(snowX, snowY, 3, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    // Draw equation
    if (showEquation) {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
      ctx.fillRect(canvas.width / 2 - 100, 20, 200, 30);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 14px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(selectedReaction.equation, canvas.width / 2, 40);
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
  }, [animatedMolecules, isPlaying, reactionProgress, selectedReaction, showEquation, showEnergyInfo]);

  const handleElementSelect = (element: Element) => {
    setSelectedElements(prev => {
      const exists = prev.find(el => el.symbol === element.symbol);
      if (exists) {
        return prev.filter(el => el.symbol !== element.symbol);
      } else {
        return [...prev, element];
      }
    });
  };

  const handleReactionSelect = (reaction: ChemicalReaction) => {
    setSelectedReaction(reaction);
    setIsPlaying(false);
    setReactionProgress(0);
  };

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleReset = () => {
    setIsPlaying(false);
    setReactionProgress(0);
    initializeMolecules();
  };

  const getReactionTypeIcon = (type: string) => {
    switch (type) {
      case 'combustion': return <Flame className="w-4 h-4" />;
      case 'synthesis': return <Plus className="w-4 h-4" />;
      case 'decomposition': return <Minus className="w-4 h-4" />;
      case 'acid-base': return <Beaker className="w-4 h-4" />;
      default: return <Atom className="w-4 h-4" />;
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 lg:p-6">
      <div className="mb-6">
        <h2 className="text-xl lg:text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
          <FlaskConical className="w-5 h-5 lg:w-6 lg:h-6 mr-2" />
          Chemical Reaction Simulator
        </h2>
        
        {/* Element Selection */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Select Elements</h3>
          <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-2">
            {allElements.map((element) => (
              <button
                key={element.symbol}
                onClick={() => handleElementSelect(element)}
                className={`p-2 rounded-lg border-2 transition-all text-xs font-medium ${
                  selectedElements.find(el => el.symbol === element.symbol)
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300'
                    : 'border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500 text-gray-700 dark:text-gray-300'
                }`}
                style={{ backgroundColor: selectedElements.find(el => el.symbol === element.symbol) ? element.color + '20' : undefined }}
              >
                <div className="text-center">
                  <div className="font-bold">{element.symbol}</div>
                  <div className="text-xs opacity-70">{element.atomicNumber}</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Available Reactions */}
        {availableReactions.length > 0 && (
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Available Reactions</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {availableReactions.map((reaction) => (
                <motion.button
                  key={reaction.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleReactionSelect(reaction)}
                  className={`p-4 rounded-lg border-2 transition-all text-left ${
                    selectedReaction?.id === reaction.id
                      ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                      : 'border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-gray-900 dark:text-white text-sm">
                      {reaction.name}
                    </h4>
                    {getReactionTypeIcon(reaction.reactionType)}
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 font-mono mb-2">
                    {reaction.equation}
                  </p>
                  <div className="flex items-center justify-between text-xs">
                    <span className={`px-2 py-1 rounded ${
                      reaction.energyChange === 'exothermic' 
                        ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                        : 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                    }`}>
                      {reaction.energyChange}
                    </span>
                    <span className="text-gray-500">
                      {reaction.energyValue} kJ/mol
                    </span>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        )}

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
              
              {/* Progress Bar */}
              <div className="absolute bottom-4 left-4 right-4">
                <div className="bg-black bg-opacity-50 rounded-lg p-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white text-sm font-medium">Reaction Progress</span>
                    <span className="text-white text-sm font-bold">{Math.round(reactionProgress)}%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-3">
                    <motion.div
                      className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full"
                      initial={{ width: "0%" }}
                      animate={{ width: `${reactionProgress}%` }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Controls */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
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

              <div className="flex space-x-2">
                <button
                  onClick={() => setShowEquation(!showEquation)}
                  className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors text-sm"
                >
                  {showEquation ? 'Hide' : 'Show'} Equation
                </button>
                <button
                  onClick={() => setShowEnergyInfo(!showEnergyInfo)}
                  className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors text-sm"
                >
                  {showEnergyInfo ? 'Hide' : 'Show'} Energy
                </button>
              </div>
            </div>

            {/* Reaction Info */}
            <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-semibold text-gray-900 dark:text-white text-lg">
                  {selectedReaction.name}
                </h3>
                <div className="flex items-center space-x-2">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    selectedReaction.energyChange === 'exothermic' 
                      ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                      : 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                  }`}>
                    {selectedReaction.energyChange === 'exothermic' ? 'Heat Released' : 'Heat Absorbed'}
                  </span>
                </div>
              </div>
              
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                {selectedReaction.description}
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
                <div className="flex items-center space-x-2">
                  <Atom className="w-4 h-4 text-blue-500" />
                  <span className="text-gray-700 dark:text-gray-300">
                    <strong>Type:</strong> {selectedReaction.reactionType.replace('-', ' ')}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Thermometer className="w-4 h-4 text-orange-500" />
                  <span className="text-gray-700 dark:text-gray-300">
                    <strong>Energy:</strong> {selectedReaction.energyValue} kJ/mol
                  </span>
                </div>
                {selectedReaction.conditions && (
                  <div className="flex items-center space-x-2">
                    <Info className="w-4 h-4 text-purple-500" />
                    <span className="text-gray-700 dark:text-gray-300">
                      <strong>Conditions:</strong> {selectedReaction.conditions}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {selectedElements.length === 0 && (
          <div className="text-center py-12">
            <Atom className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
            <p className="text-gray-500 dark:text-gray-400">
              Select elements above to see available chemical reactions
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default EnhancedReactionSimulator;
