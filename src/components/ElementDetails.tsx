import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Heart, Atom, Eye, EyeOff, FlaskConical } from 'lucide-react';
import { Element } from '../types/element';
import Atom3DSimple from './Atom3DSimple';
import compoundsData from '../data/compounds.json';

interface ElementDetailsProps {
  element: Element;
  onClose: () => void;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

const ElementDetails: React.FC<ElementDetailsProps> = ({
  element,
  onClose,
  isFavorite,
  onToggleFavorite,
}) => {
  const [show3DModel, setShow3DModel] = useState(false);
  const getCategoryColor = (category: string) => {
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

  const getCategoryName = (category: string) => {
    const names: Record<string, string> = {
      'alkali-metal': 'Alkali Metal',
      'alkaline-earth': 'Alkaline Earth Metal',
      'transition-metal': 'Transition Metal',
      'post-transition': 'Post-Transition Metal',
      'metalloid': 'Metalloid',
      'nonmetal': 'Nonmetal',
      'halogen': 'Halogen',
      'noble-gas': 'Noble Gas',
      'lanthanide': 'Lanthanide',
      'actinide': 'Actinide',
    };
    return names[category] || category;
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden">
        {/* Background overlay */}
        <motion.div
          className="absolute inset-0 bg-black bg-opacity-50 transition-opacity"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        />

        {/* Modal container */}
        <div className="relative inset-0 flex items-center justify-center p-4">
          {/* Modal panel */}
          <motion.div
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-7xl max-h-[90vh] flex flex-col"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex-1 overflow-y-auto px-8 py-6">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <div className={`w-16 h-16 rounded-lg ${getCategoryColor(element.category)} flex items-center justify-center text-white text-2xl font-bold shadow-lg`}>
                    {element.symbol}
                  </div>
                  <div>
                    <h2 className="text-4xl font-bold text-gray-900 dark:text-white">{element.name}</h2>
                    <p className="text-xl text-gray-600 dark:text-gray-400">Atomic Number: {element.number}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => setShow3DModel(!show3DModel)}
                    className={`p-3 rounded-xl transition-all transform hover:scale-105 ${
                      show3DModel 
                        ? 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 shadow-lg' 
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600 shadow-md'
                    }`}
                    aria-label="Toggle 3D Model"
                    title={show3DModel ? "Hide 3D Model" : "Show 3D Model"}
                  >
                    {show3DModel ? <EyeOff className="w-6 h-6" /> : <Eye className="w-6 h-6" />}
                  </button>
                  <button
                    onClick={onToggleFavorite}
                    className={`p-3 rounded-xl transition-all transform hover:scale-105 ${
                      isFavorite 
                        ? 'bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-400 shadow-lg' 
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600 shadow-md'
                    }`}
                    aria-label="Toggle favorite"
                  >
                    <Heart className={`w-6 h-6 ${isFavorite ? 'fill-current' : ''}`} />
                  </button>
                  <button
                    onClick={onClose}
                    className="p-3 rounded-xl bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600 transition-all transform hover:scale-105 shadow-md"
                    aria-label="Close"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
              </div>

              {/* 3D Atom Model */}
              <AnimatePresence>
                {show3DModel && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="mb-6"
                  >
                    <div className="bg-gray-900 dark:bg-black rounded-xl p-4 shadow-inner">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="text-lg font-semibold text-white flex items-center">
                          <Atom className="w-5 h-5 mr-2" />
                          3D Atomic Structure
                        </h3>
                        <div className="text-xs text-gray-400">
                          Drag to rotate, scroll to zoom
                        </div>
                      </div>
                      <div className="rounded-lg overflow-hidden">
                        <Atom3DSimple element={element} className="w-full" />
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Basic Properties */}
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">Atomic Number</p>
                  <p className="text-xl font-semibold text-gray-900 dark:text-white">{element.number}</p>
                </div>
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">Atomic Mass</p>
                  <p className="text-xl font-semibold text-gray-900 dark:text-white">{element.mass.toFixed(3)}</p>
                </div>
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">Period</p>
                  <p className="text-xl font-semibold text-gray-900 dark:text-white">{element.period}</p>
                </div>
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">Group</p>
                  <p className="text-xl font-semibold text-gray-900 dark:text-white">{element.group}</p>
                </div>
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">Melting Point</p>
                  <p className="text-xl font-semibold text-gray-900 dark:text-white">{element.meltingPoint} K</p>
                </div>
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">Boiling Point</p>
                  <p className="text-xl font-semibold text-gray-900 dark:text-white">{element.boilingPoint} K</p>
                </div>
              </div>

              {/* Electron Configuration */}
              <div className="mb-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Electron Configuration</h3>
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                  <p className="font-mono text-lg text-gray-900 dark:text-white">{element.electronConfiguration}</p>
                </div>
              </div>

              {/* Description */}
              <div className="mb-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Description</h3>
                <p className="text-base text-gray-700 dark:text-gray-300 leading-relaxed">{element.description}</p>
              </div>

              {/* Uses */}
              <div className="mb-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Common Uses</h3>
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                  <p className="text-base text-gray-700 dark:text-gray-300 leading-relaxed">{element.uses}</p>
                </div>
              </div>

              {/* Compounds */}
              <div className="mb-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-3">
                  <FlaskConical className="w-6 h-6" />
                  Common Compounds
                </h3>
                <div className="space-y-4">
                  {(() => {
                    const elementCompounds = compoundsData.find(c => c.element === element.symbol);
                    if (!elementCompounds || elementCompounds.compounds.length === 0) {
                      return (
                        <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                          <p className="text-gray-500 dark:text-gray-400 text-base">No compounds data available for this element.</p>
                        </div>
                      );
                    }
                    return elementCompounds.compounds.map((compound, index) => (
                      <div key={index} className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h4 className="text-lg font-medium text-gray-900 dark:text-white">{compound.name}</h4>
                            <p className="text-base font-mono text-blue-600 dark:text-blue-400">{compound.formula}</p>
                          </div>
                        </div>
                        <p className="text-base text-gray-600 dark:text-gray-300 mb-3 leading-relaxed">{compound.description}</p>
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                          <span className="font-medium">Uses:</span> {compound.uses}
                        </div>
                      </div>
                    ));
                  })()}
                </div>
              </div>

              {/* External Links */}
              <div className="flex justify-center space-x-4 mt-8">
                <a
                  href={`https://en.wikipedia.org/wiki/${element.name}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-base font-medium"
                >
                  <ExternalLink className="w-5 h-5" />
                  <span>Wikipedia</span>
                </a>
                <a
                  href={`https://www.webelements.com/${element.name}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors text-base font-medium"
                >
                  <ExternalLink className="w-5 h-5" />
                  <span>WebElements</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
};

export default ElementDetails;
