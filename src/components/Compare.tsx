import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import ElementCard from './ElementCard';
import { Element } from '../types/element';

interface CompareProps {
  elements: Element[];
  favorites: number[];
  onToggleFavorite: (element: Element) => void;
}

const Compare: React.FC<CompareProps> = ({ elements, favorites, onToggleFavorite }) => {
  const [selectedElements, setSelectedElements] = useState<(Element | null)[]>([null, null]);

  const handleElementSelect = (element: Element, index: number) => {
    const newSelected = [...selectedElements];
    
    // Check if element is already selected in the other slot
    const otherIndex = index === 0 ? 1 : 0;
    if (selectedElements[otherIndex]?.number === element.number) {
      // Swap elements
      newSelected[index] = element;
      newSelected[otherIndex] = selectedElements[index];
    } else {
      // Normal selection
      newSelected[index] = element;
    }
    
    setSelectedElements(newSelected);
  };

  const clearSelection = (index: number) => {
    const newSelected = [...selectedElements];
    newSelected[index] = null;
    setSelectedElements(newSelected);
  };

  const swapElements = () => {
    setSelectedElements([selectedElements[1], selectedElements[0]]);
  };

  const PropertyRow: React.FC<{ label: string; values: (string | number)[] }> = ({ label, values }) => (
    <tr className="border-b border-gray-200 dark:border-gray-700">
      <td className="py-3 px-4 font-medium text-gray-900 dark:text-white bg-gray-50 dark:bg-gray-800">
        {label}
      </td>
      {values.map((value, index) => (
        <td key={index} className="py-3 px-4 text-gray-700 dark:text-gray-300 text-center">
          {value || '-'}
        </td>
      ))}
    </tr>
  );

  return (
    <div className="space-y-6">
      {/* Selection Area */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 transition-colors duration-300">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Select Elements to Compare</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[0, 1].map((index) => (
            <div key={index} className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Element {index + 1}
                </h3>
                {selectedElements[index] && (
                  <button
                    onClick={() => clearSelection(index)}
                    className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900 rounded-lg transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
              
              {selectedElements[index] ? (
                <div className="space-y-4">
                  <ElementCard
                    element={selectedElements[index]!}
                    onClick={() => {}}
                    isFavorite={favorites.includes(selectedElements[index]!.number)}
                    onToggleFavorite={onToggleFavorite}
                  />
                  <div className="text-center">
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Click another element to replace
                    </p>
                  </div>
                </div>
              ) : (
                <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-8 text-center">
                  <p className="text-gray-500 dark:text-gray-400">
                    Click an element below to select
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {selectedElements[0] && selectedElements[1] && (
          <div className="flex justify-center mt-6">
            <button
              onClick={swapElements}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Swap</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* Element Grid for Selection */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 transition-colors duration-300">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Available Elements</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 max-h-96 overflow-y-auto">
          {elements.map((element) => (
            <ElementCard
              key={element.number}
              element={element}
              onClick={() => {
                // Select the first empty slot, or replace the first slot if both are filled
                if (!selectedElements[0]) {
                  handleElementSelect(element, 0);
                } else if (!selectedElements[1]) {
                  handleElementSelect(element, 1);
                } else {
                  handleElementSelect(element, 0);
                }
              }}
              isFavorite={favorites.includes(element.number)}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      </div>

      {/* Comparison Table */}
      {selectedElements[0] && selectedElements[1] && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden transition-colors duration-300"
        >
          <div className="p-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Comparison</h2>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 dark:bg-gray-700">
                    <th className="py-3 px-4 text-left text-sm font-medium text-gray-900 dark:text-white">
                      Property
                    </th>
                    <th className="py-3 px-4 text-center text-sm font-medium text-gray-900 dark:text-white">
                      {selectedElements[0]?.symbol} - {selectedElements[0]?.name}
                    </th>
                    <th className="py-3 px-4 text-center text-sm font-medium text-gray-900 dark:text-white">
                      {selectedElements[1]?.symbol} - {selectedElements[1]?.name}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <PropertyRow
                    label="Atomic Number"
                    values={[selectedElements[0]?.number, selectedElements[1]?.number]}
                  />
                  <PropertyRow
                    label="Symbol"
                    values={[selectedElements[0]?.symbol, selectedElements[1]?.symbol]}
                  />
                  <PropertyRow
                    label="Atomic Mass"
                    values={[
                      selectedElements[0]?.mass.toFixed(3),
                      selectedElements[1]?.mass.toFixed(3)
                    ]}
                  />
                  <PropertyRow
                    label="Category"
                    values={[selectedElements[0]?.category, selectedElements[1]?.category]}
                  />
                  <PropertyRow
                    label="Period"
                    values={[selectedElements[0]?.period, selectedElements[1]?.period]}
                  />
                  <PropertyRow
                    label="Group"
                    values={[selectedElements[0]?.group, selectedElements[1]?.group]}
                  />
                  <PropertyRow
                    label="Melting Point (K)"
                    values={[selectedElements[0]?.meltingPoint, selectedElements[1]?.meltingPoint]}
                  />
                  <PropertyRow
                    label="Boiling Point (K)"
                    values={[selectedElements[0]?.boilingPoint, selectedElements[1]?.boilingPoint]}
                  />
                  <PropertyRow
                    label="Electron Configuration"
                    values={[selectedElements[0]?.electronConfiguration, selectedElements[1]?.electronConfiguration]}
                  />
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default Compare;
