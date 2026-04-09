import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle, BookOpen, Play, ArrowRight, X, ChevronRight, Star, Zap, Target, Award, Phone, Mail, User, Github, Globe } from 'lucide-react';

interface GuideStep {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  action: string;
  details: string[];
  tips: string[];
}

interface UserGuideProps {
  onClose: () => void;
}

const guideSteps: GuideStep[] = [
  {
    id: '1',
    title: 'Periodic Table Exploration',
    description: 'Explore the interactive periodic table',
    icon: Target,
    action: 'Click on any element to see detailed information',
    details: [
      '118 elements with complete information',
      'Interactive 3D models available',
      'Real-world applications and uses',
      'Electron configuration visualization'
    ],
    tips: [
      'Use search to find specific elements',
      'Filter by element type or properties',
      'Click favorites to save elements',
      'Use 3D view for molecular structure'
    ]
  },
  {
    id: '2',
    title: 'Chemistry Calculator',
    description: 'Calculate molarity, dilutions, gas laws, and pH',
    icon: Zap,
    action: 'Go to Calculator tab and input your values',
    details: [
      'Molarity calculations with step-by-step explanations',
      'Dilution calculator for lab work',
      'Ideal gas law calculations (PV=nRT)',
      'pH calculations for acids and bases'
    ],
    tips: [
      'Always use SI units (Liters, Kelvin, atm)',
      'Check your calculations with the formula display',
      'Save important calculations for later',
      'Use the pro tips for better accuracy'
    ]
  },
  {
    id: '3',
    title: 'Real-World Reactions',
    description: 'Learn about practical chemical reactions',
    icon: BookOpen,
    action: 'Browse reactions by type or search specific ones',
    details: [
      '8 real chemical reactions with applications',
      'Industrial processes and biological systems',
      'Safety information and handling guidelines',
      'Reaction conditions and mechanisms'
    ],
    tips: [
      'Filter by reaction type (synthesis, combustion, etc.)',
      'Check difficulty level for your understanding',
      'Read safety information before attempting',
      'Explore real-world applications'
    ]
  },
  {
    id: '4',
    title: 'Laboratory Safety',
    description: 'Essential safety protocols for chemistry labs',
    icon: Award,
    action: 'Review safety guidelines by category',
    details: [
      'Personal protective equipment (PPE) guidelines',
      'Chemical handling and storage procedures',
      'Emergency response protocols',
      'Waste disposal best practices'
    ],
    tips: [
      'Always wear appropriate PPE',
      'Know emergency procedures',
      'Keep safety equipment accessible',
      'Report all incidents immediately'
    ]
  },
  {
    id: '5',
    title: '3D Molecular Models',
    description: 'Interactive 3D visualization of molecules',
    icon: Star,
    action: 'Navigate to 3D views and explore molecules',
    details: [
      'Advanced 3D molecule viewer',
      'Atomic structure visualization',
      'Electron configuration models',
      'Interactive molecular orbitals'
    ],
    tips: [
      'Use mouse to rotate 3D models',
      'Scroll to zoom in/out',
      'Click on atoms for information',
      'Try different visualization modes'
    ]
  },
  {
    id: '6',
    title: 'Mini Games & Learning',
    description: 'Educational games to learn chemistry',
    icon: Play,
    action: 'Access Games section for interactive learning',
    details: [
      '4 different game modes',
      'Drag and drop element matching',
      'Time challenge quizzes',
      'Chemistry trivia and facts'
    ],
    tips: [
      'Start with easier game modes',
      'Track your progress and scores',
      'Challenge friends for competition',
      'Learn while playing'
    ]
  },
  {
    id: '7',
    title: 'Developer Support',
    description: 'Get help and contact the developer',
    icon: User,
    action: 'Reach out for support, feedback, or collaboration',
    details: [
      'Direct developer contact available',
      'Technical support for app features',
      'Bug reports and feature requests',
      'Educational collaboration opportunities'
    ],
    tips: [
      'Feel free to reach out anytime',
      'Report issues for quick resolution',
      'Share feedback for app improvements',
      'Connect for educational projects'
    ]
  }
];

const UserGuide: React.FC<UserGuideProps> = ({ onClose }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);

  const nextStep = () => {
    if (currentStep < guideSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const currentGuide = guideSteps[currentStep];
  const Icon = currentGuide.icon;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
    >
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <HelpCircle className="w-6 h-6" />
              User Guide
            </h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/20 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          
          {/* Progress Bar */}
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <div className="bg-white/20 rounded-full h-2">
                <div 
                  className="bg-white rounded-full h-2 transition-all duration-300"
                  style={{ width: `${((currentStep + 1) / guideSteps.length) * 100}%` }}
                />
              </div>
            </div>
            <span className="text-sm font-medium">
              {currentStep + 1} / {guideSteps.length}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 max-h-[60vh] overflow-y-auto">
          <div className="text-center">
            <div className={`w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center ${
              currentStep === 0 ? 'bg-blue-100 dark:bg-blue-900/20' : 
              currentStep === 1 ? 'bg-green-100 dark:bg-green-900/20' :
              currentStep === 2 ? 'bg-purple-100 dark:bg-purple-900/20' :
              currentStep === 3 ? 'bg-red-100 dark:bg-red-900/20' :
              currentStep === 4 ? 'bg-yellow-100 dark:bg-yellow-900/20' :
              currentStep === 5 ? 'bg-pink-100 dark:bg-pink-900/20' :
              'bg-gray-100 dark:bg-gray-900/20'
            }`}>
              <Icon className={`w-8 h-8 ${
                currentStep === 0 ? 'text-blue-600 dark:text-blue-400' : 
                currentStep === 1 ? 'text-green-600 dark:text-green-400' :
                currentStep === 2 ? 'text-purple-600 dark:text-purple-400' :
                currentStep === 3 ? 'text-red-600 dark:text-red-400' :
                currentStep === 4 ? 'text-yellow-600 dark:text-yellow-400' :
                currentStep === 5 ? 'text-pink-600 dark:text-pink-400' :
                'text-gray-600 dark:text-gray-400'
              }`} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
              {currentGuide.title}
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              {currentGuide.description}
            </p>
          </div>

          {/* Action */}
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
            <div className="flex items-center gap-3">
              <ChevronRight className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              <div>
                <h4 className="font-semibold text-blue-900 dark:text-blue-300">How to use:</h4>
                <p className="text-blue-800 dark:text-blue-300">{currentGuide.action}</p>
              </div>
            </div>
          </div>

          {/* Details */}
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Features:</h4>
            <ul className="space-y-2">
              {currentGuide.details.map((detail, index) => (
                <li key={index} className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-gray-600 dark:text-gray-300">{detail}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tips */}
          <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4">
            <h4 className="font-semibold text-yellow-900 dark:text-yellow-300 mb-3 flex items-center gap-2">
              <Star className="w-4 h-4" />
              Pro Tips:
            </h4>
            <ul className="space-y-1">
              {currentGuide.tips.map((tip, index) => (
                <li key={index} className="text-sm text-yellow-800 dark:text-yellow-300 flex items-start gap-2">
                  <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full mt-2 flex-shrink-0"></div>
                  {tip}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information - Only for Developer Support */}
          {currentGuide.id === '7' && (
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg p-6 border border-blue-200 dark:border-blue-800">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <User className="w-5 h-5" />
                Developer Contact Information
              </h4>
              
              <div className="space-y-4">
                {/* Phone */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center">
                    <Phone className="w-5 h-5 text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">Phone</p>
                    <a 
                      href="tel:+918433119948" 
                      className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 underline transition-colors cursor-pointer"
                      onClick={(e) => {
                        e.preventDefault();
                        window.open('tel:+918433119948');
                      }}
                    >
                      +91 84331 19948
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center">
                    <Mail className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">Email</p>
                    <a 
                      href="mailto:rashidalicse@gmail.com" 
                      className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 underline transition-colors cursor-pointer"
                      onClick={(e) => {
                        e.preventDefault();
                        window.location.href = 'mailto:rashidalicse@gmail.com';
                      }}
                    >
                      rashidalicse@gmail.com
                    </a>
                  </div>
                </div>

                {/* Additional Info */}
                <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                    Available for:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-200 rounded-full text-xs">
                      Technical Support
                    </span>
                    <span className="px-3 py-1 bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-200 rounded-full text-xs">
                      Bug Reports
                    </span>
                    <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900/20 text-purple-800 dark:text-purple-200 rounded-full text-xs">
                      Feature Requests
                    </span>
                    <span className="px-3 py-1 bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-200 rounded-full text-xs">
                      Educational Collaboration
                    </span>
                  </div>
                </div>

                <div className="mt-4 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
                    Feel free to reach out anytime! I'm happy to help with any questions, feedback, or collaboration opportunities.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="border-t border-gray-200 dark:border-gray-700 p-4">
          <div className="flex items-center justify-between">
            <button
              onClick={prevStep}
              disabled={currentStep === 0}
              className="px-4 py-2 bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg font-medium transition-colors"
            >
              Previous
            </button>

            <div className="flex gap-2">
              {guideSteps.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentStep(index)}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    index === currentStep ? 'bg-blue-500' : 'bg-gray-300 dark:bg-gray-600'
                  }`}
                />
              ))}
            </div>

            {currentStep === guideSteps.length - 1 ? (
              <button
                onClick={onClose}
                className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg font-medium transition-colors flex items-center gap-2"
              >
                Get Started
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={nextStep}
                className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors flex items-center gap-2"
              >
                Next
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default UserGuide;
