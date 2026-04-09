import React from 'react';
import { motion } from 'framer-motion';
import ElementCard from './ElementCard';
import { Element } from '../types/element';

interface PeriodicTableProps {
  elements: Element[];
  onElementClick: (element: Element) => void;
  favorites: number[];
  onToggleFavorite: (element: Element) => void;
  searchTerm: string;
}

const PeriodicTable: React.FC<PeriodicTableProps> = ({
  elements,
  onElementClick,
  favorites,
  onToggleFavorite,
  searchTerm,
}) => {
  // Create the periodic table layout
  const tableLayout: (Element | null)[][] = Array(9).fill(null).map(() => Array(18).fill(null));

  // Place elements in their correct positions
  elements.forEach(element => {
    const row = element.period - 1;
    let col = element.group - 1;

    // Handle lanthanides and actinides (placed below main table)
    if (element.category === 'lanthanide') {
      tableLayout[8][col] = element; // Row 9 (index 8) for lanthanides
    } else if (element.category === 'actinide') {
      tableLayout[7][col] = element; // Row 8 (index 7) for actinides
    } else if (row < 7) {
      tableLayout[row][col] = element;
    }
  });

  const isHighlighted = (element: Element): boolean => {
    return Boolean(searchTerm && (
      element.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      element.symbol.toLowerCase().includes(searchTerm.toLowerCase())
    ));
  };

  return (
    <div className="space-y-4 lg:space-y-6">
      {/* Legend */}
      <motion.div 
        className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 lg:p-6 transition-all duration-300 hover:shadow-xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h3 className="text-lg lg:text-xl font-bold mb-3 lg:mb-4 text-gray-900 dark:text-white flex items-center">
          <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
          Element Categories
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-10 gap-2 lg:gap-3">
          {[
            { category: 'alkali-metal', name: 'Alkali Metal' },
            { category: 'alkaline-earth', name: 'Alkaline Earth' },
            { category: 'transition-metal', name: 'Transition Metal' },
            { category: 'post-transition', name: 'Post-Transition' },
            { category: 'metalloid', name: 'Metalloid' },
            { category: 'nonmetal', name: 'Nonmetal' },
            { category: 'halogen', name: 'Halogen' },
            { category: 'noble-gas', name: 'Noble Gas' },
            { category: 'lanthanide', name: 'Lanthanide' },
            { category: 'actinide', name: 'Actinide' },
          ].map(({ category, name }) => (
            <motion.div
              key={category}
              className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <div className={`w-4 h-4 rounded-full ${getCategoryColor(category)} shadow-sm`}></div>
              <span className="text-sm text-gray-700 dark:text-gray-300 font-medium">{name}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Main Periodic Table */}
      <motion.div 
        className="bg-white dark:bg-gray-800 rounded-xl shadow-xl p-3 lg:p-6 overflow-x-auto transition-all duration-300"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div className="periodic-grid min-w-[600px] lg:min-w-[800px] relative">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50/20 to-purple-50/20 dark:from-blue-900/10 dark:to-purple-900/10 pointer-events-none rounded-xl"></div>
          {tableLayout.map((row, rowIndex) => (
            <React.Fragment key={rowIndex}>
              {row.map((element, colIndex) => {
                if (element) {
                  return (
                    <ElementCard
                      key={element.number}
                      element={element}
                      onClick={onElementClick}
                      isHighlighted={isHighlighted(element)}
                      isFavorite={favorites.includes(element.number)}
                      onToggleFavorite={onToggleFavorite}
                    />
                  );
                } else {
                  // Empty cells for proper spacing
                  return <div key={`${rowIndex}-${colIndex}`} className="w-full" />;
                }
              })}
            </React.Fragment>
          ))}
        </div>
      </motion.div>

      {/* Lanthanides and Actinides Labels */}
      <motion.div 
        className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 lg:p-6 transition-all duration-300"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6 text-sm">
          <div>
            <h4 className="font-bold text-gray-900 dark:text-white mb-3 flex items-center">
              <span className="w-2 h-2 bg-rose-500 rounded-full mr-2"></span>
              Lanthanides (57-71)
            </h4>
            <div className="flex flex-wrap gap-2">
              {elements
                .filter(e => e.category === 'lanthanide')
                .map(element => (
                  <ElementCard
                    key={element.number}
                    element={element}
                    onClick={onElementClick}
                    isHighlighted={isHighlighted(element)}
                    isFavorite={favorites.includes(element.number)}
                    onToggleFavorite={onToggleFavorite}
                  />
                ))}
            </div>
          </div>
          <div>
            <h4 className="font-bold text-gray-900 dark:text-white mb-3 flex items-center">
              <span className="w-2 h-2 bg-amber-500 rounded-full mr-2"></span>
              Actinides (89-103)
            </h4>
            <div className="flex flex-wrap gap-2">
              {elements
                .filter(e => e.category === 'actinide')
                .map(element => (
                  <ElementCard
                    key={element.number}
                    element={element}
                    onClick={onElementClick}
                    isHighlighted={isHighlighted(element)}
                    isFavorite={favorites.includes(element.number)}
                    onToggleFavorite={onToggleFavorite}
                  />
                ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const getCategoryColor = (category: string): string => {
  const colors: Record<string, string> = {
    'alkali-metal': 'bg-red-500',
    'alkaline-earth': 'bg-teal-500',
    'transition-metal': 'bg-blue-500',
    'post-transition': 'bg-green-500',
    'metalloid': 'bg-yellow-500',
    'nonmetal': 'bg-pink-500',
    'halogen': 'bg-indigo-500',
    'noble-gas': 'bg-purple-500',
    'lanthanide': 'bg-rose-500',
    'actinide': 'bg-amber-500',
  };
  return colors[category] || 'bg-gray-500';
};

export default PeriodicTable;
