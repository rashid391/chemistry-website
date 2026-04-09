import React, { useEffect, useState, useRef } from 'react';
import { Player } from '@lottiefiles/react-lottie-player';
import { motion } from 'framer-motion';

interface LottieAnimationProps {
  animationPath: string;
  className?: string;
  autoplay?: boolean;
  loop?: boolean;
  speed?: number;
  onComplete?: () => void;
  width?: number;
  height?: number;
}

// Predefined animation data for chemistry concepts
const chemistryAnimations = {
  atom: {
    path: 'https://assets2.lottiefiles.com/packages/lf20_kk8flp2g.json',
    description: 'Atom animation with electron orbits'
  },
  molecule: {
    path: 'https://assets9.lottiefiles.com/packages/lf20_1a9qj6.json',
    description: 'Molecule formation animation'
  },
  reaction: {
    path: 'https://assets4.lottiefiles.com/packages/lf20_bcah3yco.json',
    description: 'Chemical reaction animation'
  },
  experiment: {
    path: 'https://assets3.lottiefiles.com/packages/lf20_vj9p6s.json',
    description: 'Laboratory experiment animation'
  },
  loading: {
    path: 'https://assets2.lottiefiles.com/packages/lf20_a2chheio.json',
    description: 'Loading animation'
  },
  success: {
    path: 'https://assets4.lottiefiles.com/packages/lf20_y9zrlj.json',
    description: 'Success celebration animation'
  },
  thinking: {
    path: 'https://assets1.lottiefiles.com/packages/lf20_x62chp.json',
    description: 'Thinking/processing animation'
  }
};

const LottieAnimation: React.FC<LottieAnimationProps> = ({
  animationPath,
  className = '',
  autoplay = true,
  loop = true,
  speed = 1,
  onComplete,
  width = 300,
  height = 300
}) => {
  const playerRef = useRef<any>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const player = playerRef.current;
    
    if (player) {
      player.addEventListener('load', () => {
        setIsLoaded(true);
      });
      
      player.addEventListener('complete', () => {
        if (onComplete) {
          onComplete();
        }
      });
    }
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className={`flex items-center justify-center ${className}`}
    >
      {!isLoaded && (
        <div className="w-full h-full flex items-center justify-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full"
          />
        </div>
      )}
      
      <Player
        ref={playerRef}
        src={animationPath}
        autoplay={autoplay}
        loop={loop}
        speed={speed}
        style={{ width, height }}
        className="w-full h-full"
      />
    </motion.div>
  );
};

// Specialized chemistry animation components
export const AtomAnimation: React.FC<{ className?: string }> = ({ className = '' }) => (
  <LottieAnimation
    animationPath={chemistryAnimations.atom.path}
    className={className}
    width={200}
    height={200}
  />
);

export const MoleculeAnimation: React.FC<{ className?: string }> = ({ className = '' }) => (
  <LottieAnimation
    animationPath={chemistryAnimations.molecule.path}
    className={className}
    width={250}
    height={250}
  />
);

export const ReactionAnimation: React.FC<{ className?: string; onComplete?: () => void }> = ({ 
  className = '', 
  onComplete 
}) => (
  <LottieAnimation
    animationPath={chemistryAnimations.reaction.path}
    className={className}
    width={300}
    height={300}
    onComplete={onComplete}
  />
);

export const LoadingAnimation: React.FC<{ className?: string }> = ({ className = '' }) => (
  <LottieAnimation
    animationPath={chemistryAnimations.loading.path}
    className={className}
    width={150}
    height={150}
  />
);

export const SuccessAnimation: React.FC<{ className?: string; onComplete?: () => void }> = ({ 
  className = '', 
  onComplete 
}) => (
  <LottieAnimation
    animationPath={chemistryAnimations.success.path}
    className={className}
    width={200}
    height={200}
    loop={false}
    onComplete={onComplete}
  />
);

export const ThinkingAnimation: React.FC<{ className?: string }> = ({ className = '' }) => (
  <LottieAnimation
    animationPath={chemistryAnimations.thinking.path}
    className={className}
    width={180}
    height={180}
  />
);

// Animated background component
export const AnimatedBackground: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -100, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-20 left-20 w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20"
        />
        <motion.div
          animate={{
            x: [0, -100, 0],
            y: [0, 100, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-40 right-20 w-64 h-64 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20"
        />
        <motion.div
          animate={{
            x: [0, 50, -50, 0],
            y: [0, 50, -50, 0],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute bottom-20 left-1/2 w-64 h-64 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20"
        />
      </div>
      
      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};

// Floating animation component
export const FloatingAnimation: React.FC<{ 
  children: React.ReactNode;
  duration?: number;
  delay?: number;
  className?: string;
}> = ({ children, duration = 3, delay = 0, className = '' }) => {
  return (
    <motion.div
      animate={{
        y: [0, -20, 0],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut"
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// Pulse animation component
export const PulseAnimation: React.FC<{ 
  children: React.ReactNode;
  scale?: number;
  duration?: number;
  className?: string;
}> = ({ children, scale = 1.05, duration = 2, className = '' }) => {
  return (
    <motion.div
      animate={{
        scale: [1, scale, 1],
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: "easeInOut"
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// Slide in animation component
export const SlideInAnimation: React.FC<{ 
  children: React.ReactNode;
  direction?: 'left' | 'right' | 'up' | 'down';
  delay?: number;
  className?: string;
}> = ({ children, direction = 'up', delay = 0, className = '' }) => {
  const getInitialPosition = () => {
    switch (direction) {
      case 'left': return { x: -100, y: 0 };
      case 'right': return { x: 100, y: 0 };
      case 'up': return { x: 0, y: 100 };
      case 'down': return { x: 0, y: -100 };
      default: return { x: 0, y: 100 };
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, ...getInitialPosition() }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default LottieAnimation;
