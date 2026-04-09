import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, X, Download, Upload, Trash2 } from 'lucide-react';
import { Element } from '../types/element';

interface FavoritesManagerProps {
  favorites: number[];
  elements: Element[];
  onRemoveFavorite: (elementNumber: number) => void;
  onClearAll: () => void;
  isOpen: boolean;
  onClose: () => void;
}

const FavoritesManager: React.FC<FavoritesManagerProps> = ({
  favorites,
  elements,
  onRemoveFavorite,
  onClearAll,
  isOpen,
  onClose,
}) => {
  const favoriteElements = elements.filter(element => favorites.includes(element.number));

  const exportFavorites = () => {
    const data = {
      favorites: favorites,
      elements: favoriteElements.map(el => ({
        number: el.number,
        symbol: el.symbol,
        name: el.name,
        category: el.category
      })),
      exportDate: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `periodic-table-favorites-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const importFavorites = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target?.result as string);
          if (data.favorites && Array.isArray(data.favorites)) {
            // This would need to be handled by the parent component
            console.log('Imported favorites:', data.favorites);
          }
        } catch (error) {
          console.error('Failed to import favorites:', error);
        }
      };
      reader.readAsText(file);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ type: "spring", duration: 0.3 }}
          className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl w-full max-w-2xl max-h-[80vh] overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="p-4 lg:p-6 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Heart className="w-5 h-5 lg:w-6 lg:h-6 text-red-500" />
                <h2 className="text-xl lg:text-2xl font-bold text-gray-900 dark:text-white">
                  My Favorites ({favorites.length})
                </h2>
              </div>
              <button
                onClick={onClose}
                className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Actions */}
          <div className="p-4 lg:p-6 border-b border-gray-200 dark:border-gray-700">
            <div className="flex flex-wrap gap-2 lg:gap-3">
              <button
                onClick={exportFavorites}
                disabled={favorites.length === 0}
                className="flex items-center space-x-2 px-3 lg:px-4 py-2 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-300 text-white rounded-lg font-medium transition-colors text-sm lg:text-base"
              >
                <Download className="w-4 h-4" />
                <span className="hidden sm:inline">Export</span>
              </button>
              
              <label className="flex items-center space-x-2 px-3 lg:px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg font-medium transition-colors cursor-pointer text-sm lg:text-base">
                <Upload className="w-4 h-4" />
                <span className="hidden sm:inline">Import</span>
                <input
                  type="file"
                  accept=".json"
                  onChange={importFavorites}
                  className="hidden"
                />
              </label>
              
              <button
                onClick={onClearAll}
                disabled={favorites.length === 0}
                className="flex items-center space-x-2 px-3 lg:px-4 py-2 bg-red-500 hover:bg-red-600 disabled:bg-gray-300 text-white rounded-lg font-medium transition-colors text-sm lg:text-base"
              >
                <Trash2 className="w-4 h-4" />
                <span className="hidden sm:inline">Clear All</span>
              </button>
            </div>
          </div>

          {/* Favorites List */}
          <div className="p-4 lg:p-6 overflow-y-auto max-h-[50vh]">
            {favoriteElements.length === 0 ? (
              <div className="text-center py-8 lg:py-12">
                <Heart className="w-12 h-12 lg:w-16 lg:h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                <p className="text-gray-500 dark:text-gray-400 text-sm lg:text-base">
                  No favorites yet. Start adding elements to your favorites!
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 lg:gap-4">
                {favoriteElements.map((element) => (
                  <motion.div
                    key={element.number}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="relative group"
                  >
                    <div className={`
                      rounded-lg p-3 lg:p-4 text-center cursor-pointer
                      bg-gradient-to-br from-blue-500 to-purple-500
                      text-white shadow-lg hover:shadow-xl transition-all duration-200
                      transform hover:scale-105
                    `}>
                      <button
                        onClick={() => onRemoveFavorite(element.number)}
                        className="absolute -top-2 -right-2 bg-red-500 hover:bg-red-600 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X className="w-3 h-3" />
                      </button>
                      
                      <div className="text-xs lg:text-sm font-semibold opacity-80">
                        {element.number}
                      </div>
                      
                      <div className="text-lg lg:text-xl font-bold my-1">
                        {element.symbol}
                      </div>
                      
                      <div className="text-xs lg:text-sm opacity-90 truncate">
                        {element.name}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default FavoritesManager;
