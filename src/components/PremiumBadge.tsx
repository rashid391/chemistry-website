import React from 'react';
import { motion } from 'framer-motion';
import { Crown, Sparkles } from 'lucide-react';

interface PremiumBadgeProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  animated?: boolean;
  className?: string;
}

const PremiumBadge: React.FC<PremiumBadgeProps> = ({ 
  size = 'md', 
  showText = true, 
  animated = true,
  className = ''
}) => {
  const sizeClasses = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1.5 text-sm',
    lg: 'px-4 py-2 text-base'
  };

  const iconSizes = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5'
  };

  return (
    <motion.div
      animate={animated ? { scale: [1, 1.1, 1] } : {}}
      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      className={`inline-flex items-center space-x-1 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-full font-medium ${sizeClasses[size]} ${className}`}
    >
      <Crown className={`${iconSizes[size]} text-yellow-300`} />
      {showText && <span>Premium</span>}
    </motion.div>
  );
};

export default PremiumBadge;
