import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FlaskConical, Beaker, TestTube, Flame, Droplets, Zap, AlertTriangle, Info, Search, Filter, BookOpen, Play, Pause } from 'lucide-react';

interface ChemicalReaction {
  id: string;
  name: string;
  equation: string;
  type: 'synthesis' | 'decomposition' | 'single' | 'double' | 'combustion' | 'acid-base' | 'redox';
  category: 'industrial' | 'laboratory' | 'biological' | 'environmental' | 'everyday';
  description: string;
  realWorldApplication: string;
  conditions: string;
  products: string[];
  reactants: string[];
  safety: string[];
  videoUrl?: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}

const realWorldReactions: ChemicalReaction[] = [
  {
    id: '1',
    name: 'Photosynthesis',
    equation: '6CO2 + 6H2O + light energy -> C6H12O6 + 6O2',
    type: 'synthesis',
    category: 'biological',
    description: 'The process by which plants convert light energy into chemical energy',
    realWorldApplication: 'Foundation of all life on Earth, produces oxygen and food for all living organisms',
    conditions: 'Sunlight, chlorophyll, water, carbon dioxide, suitable temperature',
    products: ['Glucose (C6H12O6)', 'Oxygen (O2)'],
    reactants: ['Carbon Dioxide (CO2)', 'Water (H2O)', 'Light Energy'],
    safety: ['Essential for life', 'No safety concerns in natural setting'],
    difficulty: 'beginner'
  },
  {
    id: '2',
    name: 'Combustion of Methane',
    equation: 'CH4 + 2O2 -> CO2 + 2H2O + energy',
    type: 'combustion',
    category: 'industrial',
    description: 'Complete combustion of natural gas (methane)',
    realWorldApplication: 'Heating homes, cooking, electricity generation in power plants',
    conditions: 'Oxygen supply, ignition source, proper ventilation',
    products: ['Carbon Dioxide (CO2)', 'Water (H2O)', 'Heat Energy'],
    reactants: ['Methane (CH4)', 'Oxygen (O2)'],
    safety: ['Risk of carbon monoxide poisoning if incomplete combustion', 'Fire hazard', 'Ensure proper ventilation'],
    difficulty: 'beginner'
  },
  {
    id: '3',
    name: 'Neutralization Reaction',
    equation: 'HCl + NaOH -> NaCl + H2O',
    type: 'acid-base',
    category: 'laboratory',
    description: 'Acid-base neutralization producing salt and water',
    realWorldApplication: 'Treating acid spills, antacid medications, water treatment',
    conditions: 'Room temperature, aqueous solution',
    products: ['Sodium Chloride (NaCl)', 'Water (H2O)'],
    reactants: ['Hydrochloric Acid (HCl)', 'Sodium Hydroxide (NaOH)'],
    safety: ['Exothermic reaction', 'Wear protective equipment', 'Handle acids and bases with care'],
    difficulty: 'beginner'
  },
  {
    id: '4',
    name: 'Haber Process',
    equation: 'N2 + 3H2 -> 2NH3',
    type: 'synthesis',
    category: 'industrial',
    description: 'Industrial production of ammonia from nitrogen and hydrogen',
    realWorldApplication: 'Fertilizer production, essential for global food supply',
    conditions: 'High pressure (150-300 atm), high temperature (400-500°C), iron catalyst',
    products: ['Ammonia (NH3)'],
    reactants: ['Nitrogen (N2)', 'Hydrogen (H2)'],
    safety: ['High pressure equipment', 'Toxic ammonia gas', 'Explosive hydrogen'],
    difficulty: 'advanced'
  },
  {
    id: '5',
    name: 'Rusting of Iron',
    equation: '4Fe + 3O2 + 6H2O -> 4Fe(OH)3',
    type: 'redox',
    category: 'environmental',
    description: 'Oxidation of iron in the presence of oxygen and water',
    realWorldApplication: 'Corrosion of metal structures, requires protective coatings',
    conditions: 'Presence of oxygen and water, electrolytes accelerate process',
    products: ['Iron(III) Hydroxide (Fe(OH)3)'],
    reactants: ['Iron (Fe)', 'Oxygen (O2)', 'Water (H2O)'],
    safety: ['Structural weakness in corroded materials', 'Economic impact'],
    difficulty: 'intermediate'
  },
  {
    id: '6',
    name: 'Baking Soda and Vinegar',
    equation: 'NaHCO3 + CH3COOH -> CH3COONa + CO2 + H2O',
    type: 'acid-base',
    category: 'everyday',
    description: 'Reaction between baking soda and vinegar produces carbon dioxide',
    realWorldApplication: 'Cleaning agents, baking, volcano science projects',
    conditions: 'Room temperature, aqueous solution',
    products: ['Sodium Acetate (CH3COONa)', 'Carbon Dioxide (CO2)', 'Water (H2O)'],
    reactants: ['Sodium Bicarbonate (NaHCO3)', 'Acetic Acid (CH3COOH)'],
    safety: ['Generally safe', 'Can cause pressure buildup in closed containers'],
    difficulty: 'beginner'
  },
  {
    id: '7',
    name: 'Electrolysis of Water',
    equation: '2H2O -> 2H2 + O2',
    type: 'decomposition',
    category: 'laboratory',
    description: 'Splitting water into hydrogen and oxygen using electricity',
    realWorldApplication: 'Hydrogen fuel production, oxygen generation',
    conditions: 'Electric current, electrolyte solution, suitable electrodes',
    products: ['Hydrogen (H2)', 'Oxygen (O2)'],
    reactants: ['Water (H2O)'],
    safety: ['Explosive hydrogen gas', 'Electrical hazards', 'Use proper ventilation'],
    difficulty: 'intermediate'
  },
  {
    id: '8',
    name: 'Fermentation',
    equation: 'C6H12O6 -> 2C2H5OH + 2CO2',
    type: 'decomposition',
    category: 'biological',
    description: 'Yeast converts glucose into ethanol and carbon dioxide',
    realWorldApplication: 'Alcohol production, bread making, biofuel production',
    conditions: 'Yeast enzymes, anaerobic conditions, suitable temperature',
    products: ['Ethanol (C2H5OH)', 'Carbon Dioxide (CO2)'],
    reactants: ['Glucose (C6H12O6)'],
    safety: ['Ethanol is flammable', 'Proper ventilation required', 'Age restrictions for consumption'],
    difficulty: 'intermediate'
  }
];

const RealWorldReactions: React.FC = () => {
  const [selectedReaction, setSelectedReaction] = useState<ChemicalReaction | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string>('all');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [filterDifficulty, setFilterDifficulty] = useState<string>('all');

  const filteredReactions = realWorldReactions.filter(reaction => {
    const matchesSearch = reaction.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         reaction.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         reaction.equation.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesType = filterType === 'all' || reaction.type === filterType;
    const matchesCategory = filterCategory === 'all' || reaction.category === filterCategory;
    const matchesDifficulty = filterDifficulty === 'all' || reaction.difficulty === filterDifficulty;

    return matchesSearch && matchesType && matchesCategory && matchesDifficulty;
  });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'synthesis': return <Flame className="w-4 h-4" />;
      case 'decomposition': return <TestTube className="w-4 h-4" />;
      case 'combustion': return <Zap className="w-4 h-4" />;
      case 'acid-base': return <Droplets className="w-4 h-4" />;
      case 'redox': return <Beaker className="w-4 h-4" />;
      default: return <FlaskConical className="w-4 h-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'synthesis': return 'text-green-600 bg-green-100 dark:text-green-400 dark:bg-green-900/20';
      case 'decomposition': return 'text-red-600 bg-red-100 dark:text-red-400 dark:bg-red-900/20';
      case 'combustion': return 'text-orange-600 bg-orange-100 dark:text-orange-400 dark:bg-orange-900/20';
      case 'acid-base': return 'text-blue-600 bg-blue-100 dark:text-blue-400 dark:bg-blue-900/20';
      case 'redox': return 'text-purple-600 bg-purple-100 dark:text-purple-400 dark:bg-purple-900/20';
      default: return 'text-gray-600 bg-gray-100 dark:text-gray-400 dark:bg-gray-900/20';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'industrial': return 'text-indigo-600 bg-indigo-100 dark:text-indigo-400 dark:bg-indigo-900/20';
      case 'laboratory': return 'text-cyan-600 bg-cyan-100 dark:text-cyan-400 dark:bg-cyan-900/20';
      case 'biological': return 'text-green-600 bg-green-100 dark:text-green-400 dark:bg-green-900/20';
      case 'environmental': return 'text-emerald-600 bg-emerald-100 dark:text-emerald-400 dark:bg-emerald-900/20';
      case 'everyday': return 'text-amber-600 bg-amber-100 dark:text-amber-400 dark:bg-amber-900/20';
      default: return 'text-gray-600 bg-gray-100 dark:text-gray-400 dark:bg-gray-900/20';
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'text-green-600 bg-green-100 dark:text-green-400 dark:bg-green-900/20';
      case 'intermediate': return 'text-yellow-600 bg-yellow-100 dark:text-yellow-400 dark:bg-yellow-900/20';
      case 'advanced': return 'text-red-600 bg-red-100 dark:text-red-400 dark:bg-red-900/20';
      default: return 'text-gray-600 bg-gray-100 dark:text-gray-400 dark:bg-gray-900/20';
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6"
      >
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Real-World Chemical Reactions</h2>
          <p className="text-gray-600 dark:text-gray-300">Explore practical chemistry applications in everyday life</p>
        </div>

        {/* Search and Filters */}
        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search reactions, compounds, or applications..."
              className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            />
          </div>

          <div className="flex flex-wrap gap-3">
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            >
              <option value="all">All Types</option>
              <option value="synthesis">Synthesis</option>
              <option value="decomposition">Decomposition</option>
              <option value="combustion">Combustion</option>
              <option value="acid-base">Acid-Base</option>
              <option value="redox">Redox</option>
            </select>

            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            >
              <option value="all">All Categories</option>
              <option value="industrial">Industrial</option>
              <option value="laboratory">Laboratory</option>
              <option value="biological">Biological</option>
              <option value="environmental">Environmental</option>
              <option value="everyday">Everyday</option>
            </select>

            <select
              value={filterDifficulty}
              onChange={(e) => setFilterDifficulty(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            >
              <option value="all">All Levels</option>
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>
        </div>

        {/* Reactions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredReactions.map((reaction) => (
            <motion.div
              key={reaction.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedReaction(reaction)}
              className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 cursor-pointer hover:shadow-lg transition-all"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <h3 className="font-semibold text-gray-900 dark:text-white">{reaction.name}</h3>
                  <div className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(reaction.difficulty)}`}>
                    {reaction.difficulty}
                  </div>
                </div>

                <div className="font-mono text-sm text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 p-2 rounded">
                  {reaction.equation}
                </div>

                <div className="flex flex-wrap gap-2">
                  <div className={`px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${getTypeColor(reaction.type)}`}>
                    {getTypeIcon(reaction.type)}
                    {reaction.type}
                  </div>
                  <div className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(reaction.category)}`}>
                    {reaction.category}
                  </div>
                </div>

                <p className="text-sm text-gray-600 dark:text-gray-300 line-clamp-2">
                  {reaction.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Reaction Detail Modal */}
        <AnimatePresence>
          {selectedReaction && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
              onClick={() => setSelectedReaction(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white dark:bg-gray-800 rounded-xl p-6 max-w-4xl w-full max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="space-y-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                        {selectedReaction.name}
                      </h2>
                      <div className="flex flex-wrap gap-2">
                        <div className={`px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1 ${getTypeColor(selectedReaction.type)}`}>
                          {getTypeIcon(selectedReaction.type)}
                          {selectedReaction.type}
                        </div>
                        <div className={`px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(selectedReaction.category)}`}>
                          {selectedReaction.category}
                        </div>
                        <div className={`px-3 py-1 rounded-full text-sm font-medium ${getDifficultyColor(selectedReaction.difficulty)}`}>
                          {selectedReaction.difficulty}
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => setSelectedReaction(null)}
                      className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                    >
                      ×
                    </button>
                  </div>

                  <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-lg">
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Chemical Equation</h3>
                    <div className="font-mono text-lg text-center text-gray-700 dark:text-gray-300">
                      {selectedReaction.equation}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Reactants</h3>
                      <ul className="space-y-1">
                        {selectedReaction.reactants.map((reactant, index) => (
                          <li key={index} className="text-gray-600 dark:text-gray-300 flex items-center gap-2">
                            <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                            {reactant}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Products</h3>
                      <ul className="space-y-1">
                        {selectedReaction.products.map((product, index) => (
                          <li key={index} className="text-gray-600 dark:text-gray-300 flex items-center gap-2">
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            {product}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Description</h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      {selectedReaction.description}
                    </p>
                  </div>

                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Real-World Application</h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      {selectedReaction.realWorldApplication}
                    </p>
                  </div>

                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Reaction Conditions</h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      {selectedReaction.conditions}
                    </p>
                  </div>

                  <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4">
                    <div className="flex items-start gap-3">
                      <AlertTriangle className="w-5 h-5 text-yellow-600 dark:text-yellow-400 mt-1" />
                      <div>
                        <h3 className="font-semibold text-yellow-900 dark:text-yellow-300 mb-2">Safety Considerations</h3>
                        <ul className="text-sm text-yellow-800 dark:text-yellow-300 space-y-1">
                          {selectedReaction.safety.map((safety, index) => (
                            <li key={index}>· {safety}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Educational Tips */}
        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-1" />
            <div>
              <h4 className="font-semibold text-blue-900 dark:text-blue-300">Understanding Chemical Reactions:</h4>
              <ul className="text-sm text-blue-800 dark:text-blue-300 mt-2 space-y-1">
                <li>Chemical reactions involve the breaking and forming of chemical bonds</li>
                <li>The law of conservation of mass states that matter is neither created nor destroyed</li>
                <li>Real-world applications help understand theoretical concepts better</li>
                <li>Always consider safety when working with chemical reactions</li>
              </ul>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default RealWorldReactions;
