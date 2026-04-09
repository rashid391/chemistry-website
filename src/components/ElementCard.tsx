import React from 'react';
import { motion } from 'framer-motion';
import { Element } from '../types/element';

interface ElementCardProps {
  element: Element;
  onClick: (element: Element) => void;
  isHighlighted?: boolean;
  isFavorite?: boolean;
  onToggleFavorite?: (element: Element) => void;
}

const categoryColors: Record<string, string> = {
  'alkali-metal': 'bg-alkali-metal',
  'alkaline-earth': 'bg-alkaline-earth',
  'transition-metal': 'bg-transition-metal',
  'post-transition': 'bg-post-transition',
  'metalloid': 'bg-metalloid',
  'nonmetal': 'bg-nonmetal',
  'halogen': 'bg-halogen',
  'noble-gas': 'bg-noble-gas',
  'lanthanide': 'bg-lanthanide',
  'actinide': 'bg-actinide',
};

const categoryDarkColors: Record<string, string> = {
  'alkali-metal': 'dark:bg-red-600',
  'alkaline-earth': 'dark:bg-teal-600',
  'transition-metal': 'dark:bg-blue-600',
  'post-transition': 'dark:bg-green-600',
  'metalloid': 'dark:bg-yellow-600',
  'nonmetal': 'dark:bg-pink-600',
  'halogen': 'dark:bg-indigo-600',
  'noble-gas': 'dark:bg-purple-600',
  'lanthanide': 'dark:bg-rose-600',
  'actinide': 'dark:bg-amber-600',
};

const ElementCard: React.FC<ElementCardProps> = ({
  element,
  onClick,
  isHighlighted = false,
  isFavorite = false,
  onToggleFavorite,
}) => {
  const handleCardClick = () => {
    onClick(element);
  };

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onToggleFavorite) {
      onToggleFavorite(element);
    }
  };

  return (
    <motion.div
      className={`
        relative element-transition hover-lift cursor-pointer rounded-lg p-1.5 lg:p-2 text-center
        ${categoryColors[element.category] || 'bg-gray-400'}
        ${categoryDarkColors[element.category] || 'dark:bg-gray-600'}
        ${isHighlighted ? 'ring-4 ring-yellow-400 dark:ring-yellow-500 animate-pulse' : ''}
        ${isFavorite ? 'ring-2 ring-red-500 dark:ring-red-400' : ''}
        text-white shadow-lg hover:shadow-2xl backdrop-blur-sm
        min-h-[50px] lg:min-h-[60px] flex flex-col justify-center items-center
        border border-gray-200 dark:border-gray-700
        transform-gpu
      `}
      whileHover={{ 
        scale: 1.05, 
        rotate: [0, 1, -1, 0],
        transition: { duration: 0.2 }
      }}
      whileTap={{ scale: 0.95 }}
      onClick={handleCardClick}
      initial={{ opacity: 0, y: 20, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ 
        duration: 0.4, 
        delay: element.number * 0.008,
        type: "spring",
        stiffness: 300
      }}
      layout
    >
      {onToggleFavorite && (
        <button
          onClick={handleFavoriteClick}
          className="absolute top-1 right-1 text-white hover:text-red-200 transition-colors"
          aria-label="Toggle favorite"
        >
          <svg
            className={`w-3 h-3 ${isFavorite ? 'fill-current' : 'fill-none stroke-current'}`}
            viewBox="0 0 24 24"
            strokeWidth="2"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>
      )}
      
      <div className="text-[10px] lg:text-xs font-semibold opacity-80">
        {element.number}
      </div>
      
      <div className="text-sm lg:text-lg font-bold">
        {element.symbol}
      </div>
      
      <div className="text-[10px] lg:text-xs opacity-90 truncate w-full">
        {element.name}
      </div>
      
      <div className="text-[10px] lg:text-xs opacity-70 hidden lg:block">
        {element.mass.toFixed(3)}
      </div>
    </motion.div>
  );
};

export default ElementCard;
