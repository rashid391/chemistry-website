import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, ArrowRight, Sparkles, Atom, Beaker, Calculator, Shield, HelpCircle, X } from 'lucide-react';

interface WelcomeScreenProps {
  onComplete: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [showSkip, setShowSkip] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowSkip(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  const steps = [
    {
      icon: Atom,
      title: 'Welcome to Chemistry Lab',
      description: 'Your interactive chemistry learning platform',
      color: 'from-blue-500 to-purple-600'
    },
    {
      icon: Beaker,
      title: 'Explore Real Reactions',
      description: 'Learn practical chemistry with real-world examples',
      color: 'from-green-500 to-teal-600'
    },
    {
      icon: Calculator,
      title: 'Calculate with Confidence',
      description: 'Professional chemistry calculators for your work',
      color: 'from-orange-500 to-red-600'
    },
    {
      icon: Shield,
      title: 'Safety First',
      description: 'Comprehensive laboratory safety guidelines',
      color: 'from-red-500 to-pink-600'
    }
  ];

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete();
    }
  };

  const skipWelcome = () => {
    onComplete();
  };

  const currentStepData = steps[currentStep];
  const Icon = currentStepData.icon;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4 z-50"
    >
      <div className="max-w-md w-full">
        {/* Skip Button */}
        <AnimatePresence>
          {showSkip && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex justify-end mb-4"
            >
              <button
                onClick={skipWelcome}
                className="flex items-center gap-2 px-4 py-2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-full text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
              >
                Skip
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Welcome Card */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", damping: 20 }}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden"
        >
          {/* Header */}
          <div className={`bg-gradient-to-r ${currentStepData.color} p-8 text-white relative overflow-hidden`}>
            <div className="absolute inset-0 bg-black/10"></div>
            <div className="relative z-10">
              <motion.div
                key={currentStep}
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", damping: 15 }}
                className="w-20 h-20 mx-auto mb-4 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center"
              >
                <Icon className="w-10 h-10" />
              </motion.div>
              <motion.h1
                key={`title-${currentStep}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-2xl font-bold text-center mb-2"
              >
                {currentStepData.title}
              </motion.h1>
              <motion.p
                key={`desc-${currentStep}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-center text-white/90"
              >
                {currentStepData.description}
              </motion.p>
            </div>

            {/* Decorative Elements */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -top-10 -right-10 w-20 h-20 bg-white/10 rounded-full"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="absolute -bottom-10 -left-10 w-16 h-16 bg-white/10 rounded-full"
            />
          </div>

          {/* Content */}
          <div className="p-6 space-y-6">
            {/* Features Preview */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Atom, label: 'Periodic Table', delay: 0.1 },
                { icon: Calculator, label: 'Calculators', delay: 0.2 },
                { icon: Beaker, label: 'Reactions', delay: 0.3 },
                { icon: Shield, label: 'Safety', delay: 0.4 }
              ].map((feature, index) => (
                <motion.div
                  key={feature.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: feature.delay }}
                  className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"
                >
                  <feature.icon className="w-4 h-4 text-blue-500" />
                  <span className="text-sm text-gray-700 dark:text-gray-300">{feature.label}</span>
                </motion.div>
              ))}
            </div>

            {/* Progress Dots */}
            <div className="flex justify-center gap-2">
              {steps.map((_, index) => (
                <motion.div
                  key={index}
                  className={
                    "h-2 rounded-full transition-all duration-300 " +
                    (index === currentStep ? 'w-8 bg-blue-500' : 'w-2 bg-gray-300 dark:bg-gray-600')
                  }
                />
              ))}
            </div>

            {/* Action Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={nextStep}
              className={"w-full py-3 bg-gradient-to-r " + currentStepData.color + " text-white rounded-lg font-medium flex items-center justify-center gap-2 transition-all hover:shadow-lg"}
            >
              {currentStep === steps.length - 1 ? (
                <>
                  Get Started
                  <Sparkles className="w-4 h-4" />
                </>
              ) : (
                <>
                  Next
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </motion.button>

            {/* Help Hint */}
            {currentStep === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-center text-sm text-gray-500 dark:text-gray-400 flex items-center justify-center gap-2"
              >
                <HelpCircle className="w-4 h-4" />
                Click Help button anytime for guidance
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* Floating Elements */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 left-10 text-blue-500"
        >
          <Atom className="w-8 h-8" />
        </motion.div>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-40 right-10 text-green-500"
        >
          <Beaker className="w-6 h-6" />
        </motion.div>
        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-20 left-20 text-orange-500"
        >
          <Calculator className="w-7 h-7" />
        </motion.div>
      </div>
    </motion.div>
  );
};

export default WelcomeScreen;
