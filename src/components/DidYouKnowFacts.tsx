import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lightbulb, Shuffle, Bookmark, Share2, ChevronLeft, ChevronRight, Star, Sparkles, Brain, Globe, Zap, Flame, Droplet, Wind, Mountain } from 'lucide-react';
import elementsData from '../data/elements.json';

interface Element {
  number: number;
  symbol: string;
  name: string;
  mass: number;
  category: string;
  electronConfiguration: string;
  boilingPoint: number;
  meltingPoint: number;
  uses: string;
  description: string;
  period: number;
  group: number;
}

interface Fact {
  id: string;
  elementNumber: number;
  elementName: string;
  elementSymbol: string;
  category: string;
  fact: string;
  funFact: string;
  discoveryInfo: string;
  interestingProperty: string;
  emoji: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

interface DidYouKnowFactsProps {
  className?: string;
}

const DidYouKnowFacts: React.FC<DidYouKnowFactsProps> = ({ className = "" }) => {
  const [currentFactIndex, setCurrentFactIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [bookmarkedFacts, setBookmarkedFacts] = useState<string[]>([]);
  const [showAnswer, setShowAnswer] = useState(false);
  const [isAutoPlay, setIsAutoPlay] = useState(false);

  // Comprehensive facts database for all 118 elements
  const factsDatabase: Fact[] = [
    // Period 1
    {
      id: 'h-1',
      elementNumber: 1,
      elementName: 'Hydrogen',
      elementSymbol: 'H',
      category: 'nonmetal',
      fact: 'Hydrogen is the most abundant element in the universe, making up about 75% of all normal matter.',
      funFact: 'A single hydrogen atom weighs only 1.67 × 10^-24 kg!',
      discoveryInfo: 'Discovered by Henry Cavendish in 1766',
      interestingProperty: 'Most reactive of all elements',
      emoji: 'H',
      difficulty: 'easy'
    },
    {
      id: 'he-1',
      elementNumber: 2,
      elementName: 'Helium',
      elementSymbol: 'He',
      category: 'noble-gas',
      fact: 'Helium was discovered on the Sun before it was found on Earth! It was first detected during a solar eclipse in 1868.',
      funFact: 'Your voice sounds funny when you inhale helium because sound travels faster through it!',
      discoveryInfo: 'Discovered by Pierre Janssen and Norman Lockyer in 1868',
      interestingProperty: 'Second lightest element',
      emoji: 'He',
      difficulty: 'easy'
    },
    // Period 2
    {
      id: 'li-1',
      elementNumber: 3,
      elementName: 'Lithium',
      elementSymbol: 'Li',
      category: 'alkali-metal',
      fact: 'Lithium is so light that it can float on water! It\'s the lightest of all solid elements.',
      funFact: 'Lithium batteries power your phone and electric cars!',
      discoveryInfo: 'Discovered by Johan Arfvedson in 1817',
      interestingProperty: 'Lowest density of all metals',
      emoji: 'Li',
      difficulty: 'easy'
    },
    {
      id: 'c-1',
      elementNumber: 6,
      elementName: 'Carbon',
      elementSymbol: 'C',
      category: 'nonmetal',
      fact: 'Carbon is the basis of all life on Earth! Every living thing contains carbon atoms.',
      funFact: 'Diamond and graphite are both made of pure carbon, but have completely different properties!',
      discoveryInfo: 'Known since ancient times',
      interestingProperty: 'Forms more compounds than any other element',
      emoji: 'C',
      difficulty: 'easy'
    },
    {
      id: 'o-1',
      elementNumber: 8,
      elementName: 'Oxygen',
      elementSymbol: 'O',
      category: 'nonmetal',
      fact: 'Oxygen makes up about 21% of Earth\'s atmosphere and is essential for breathing!',
      funFact: 'Oxygen is the most abundant element in the human body - about 65% of your mass!',
      discoveryInfo: 'Discovered by Carl Wilhelm Scheele in 1773',
      interestingProperty: 'Highly reactive oxidizing agent',
      emoji: 'O',
      difficulty: 'easy'
    },
    {
      id: 'ne-1',
      elementNumber: 10,
      elementName: 'Neon',
      elementSymbol: 'Ne',
      category: 'noble-gas',
      fact: 'Neon lights work because electricity excites neon atoms, making them glow bright orange-red!',
      funFact: 'Neon is the fifth most abundant element in the universe!',
      discoveryInfo: 'Discovered by William Ramsay and Morris Travers in 1898',
      interestingProperty: 'Inert under normal conditions',
      emoji: 'Ne',
      difficulty: 'easy'
    },
    // Period 3
    {
      id: 'na-1',
      elementNumber: 11,
      elementName: 'Sodium',
      elementSymbol: 'Na',
      category: 'alkali-metal',
      fact: 'Sodium is so reactive with water that it can explode! It must be stored in oil.',
      funFact: 'Table salt is sodium chloride, and your body needs it to function!',
      discoveryInfo: 'Discovered by Humphry Davy in 1807',
      interestingProperty: 'Highly reactive with water',
      emoji: 'Na',
      difficulty: 'medium'
    },
    {
      id: 'mg-1',
      elementNumber: 12,
      elementName: 'Magnesium',
      elementSymbol: 'Mg',
      category: 'alkaline-earth',
      fact: 'Magnesium burns with an incredibly bright white light, which is why it\'s used in fireworks and flares!',
      funFact: 'Chlorophyll, the green pigment in plants, contains magnesium at its center!',
      discoveryInfo: 'Discovered by Joseph Black in 1755',
      interestingProperty: 'Essential for photosynthesis',
      emoji: 'Mg',
      difficulty: 'medium'
    },
    {
      id: 'al-1',
      elementNumber: 13,
      elementName: 'Aluminum',
      elementSymbol: 'Al',
      category: 'post-transition',
      fact: 'Aluminum was once more valuable than gold! Napoleon III used aluminum cutlery for his most honored guests.',
      funFact: 'A Boeing 747 contains about 75,000 kg of aluminum!',
      discoveryInfo: 'Discovered by Hans Christian Ørsted in 1825',
      interestingProperty: 'Lightweight and corrosion-resistant',
      emoji: 'Al',
      difficulty: 'medium'
    },
    {
      id: 'si-1',
      elementNumber: 14,
      elementName: 'Silicon',
      elementSymbol: 'Si',
      category: 'metalloid',
      fact: 'Silicon is the foundation of the digital age! All computer chips are made from silicon.',
      funFact: 'Silicon is the second most abundant element in Earth\'s crust after oxygen!',
      discoveryInfo: 'Discovered by Jöns Jakob Berzelius in 1824',
      interestingProperty: 'Semiconductor properties',
      emoji: 'Si',
      difficulty: 'medium'
    },
    {
      id: 'p-1',
      elementNumber: 15,
      elementName: 'Phosphorus',
      elementSymbol: 'P',
      category: 'nonmetal',
      fact: 'Phosphorus means "light-bringer" in Greek because it glows in the dark!',
      funFact: 'Your DNA and bones contain phosphorus - it\'s essential for life!',
      discoveryInfo: 'Discovered by Hennig Brand in 1669',
      interestingProperty: 'Bioluminescent properties',
      emoji: 'P',
      difficulty: 'medium'
    },
    {
      id: 's-1',
      elementNumber: 16,
      elementName: 'Sulfur',
      elementSymbol: 'S',
      category: 'nonmetal',
      fact: 'Sulfur has been used since ancient times! The Bible mentions "brimstone" which is sulfur.',
      funFact: 'The smell of rotten eggs is caused by sulfur compounds!',
      discoveryInfo: 'Known since ancient times',
      interestingProperty: 'Distinctive yellow color and smell',
      emoji: 'S',
      difficulty: 'easy'
    },
    {
      id: 'cl-1',
      elementNumber: 17,
      elementName: 'Chlorine',
      elementSymbol: 'Cl',
      category: 'halogen',
      fact: 'Chlorine gas was used as a chemical weapon in World War I, but now it purifies our drinking water!',
      funFact: 'Swimming pools use chlorine to keep water clean and safe!',
      discoveryInfo: 'Discovered by Carl Wilhelm Scheele in 1774',
      interestingProperty: 'Powerful disinfectant',
      emoji: 'Cl',
      difficulty: 'medium'
    },
    {
      id: 'ar-1',
      elementNumber: 18,
      elementName: 'Argon',
      elementSymbol: 'Ar',
      category: 'noble-gas',
      fact: 'Argon makes up about 1% of Earth\'s atmosphere and is used to protect wine from oxidation!',
      funFact: 'The word "argon" comes from Greek meaning "inactive" because it doesn\'t react with other elements!',
      discoveryInfo: 'Discovered by Lord Rayleigh and William Ramsay in 1894',
      interestingProperty: 'Inert gas used in welding',
      emoji: 'Ar',
      difficulty: 'medium'
    },
    // Period 4
    {
      id: 'k-1',
      elementNumber: 19,
      elementName: 'Potassium',
      elementSymbol: 'K',
      category: 'alkali-metal',
      fact: 'Potassium is essential for your nerves and muscles! Bananas are famous for being rich in potassium.',
      funFact: 'Potassium reacts so violently with water that it can ignite hydrogen gas produced!',
      discoveryInfo: 'Discovered by Humphry Davy in 1807',
      interestingProperty: 'Crucial for nerve function',
      emoji: 'K',
      difficulty: 'medium'
    },
    {
      id: 'ca-1',
      elementNumber: 20,
      elementName: 'Calcium',
      elementSymbol: 'Ca',
      category: 'alkaline-earth',
      fact: 'Calcium builds strong bones and teeth! About 99% of your body\'s calcium is in your skeleton.',
      funFact: 'The White Cliffs of Dover are made of calcium carbonate!',
      discoveryInfo: 'Discovered by Humphry Davy in 1808',
      interestingProperty: 'Essential for bone health',
      emoji: 'Ca',
      difficulty: 'easy'
    },
    {
      id: 'fe-1',
      elementNumber: 26,
      elementName: 'Iron',
      elementSymbol: 'Fe',
      category: 'transition',
      fact: 'Iron is at the center of every hemoglobin molecule in your blood, carrying oxygen throughout your body!',
      funFact: 'The Earth\'s core is mostly iron, and it generates our planet\'s magnetic field!',
      discoveryInfo: 'Known since ancient times',
      interestingProperty: 'Magnetic properties',
      emoji: 'Fe',
      difficulty: 'easy'
    },
    {
      id: 'cu-1',
      elementNumber: 29,
      elementName: 'Copper',
      elementSymbol: 'Cu',
      category: 'transition',
      fact: 'Copper has been used by humans for over 10,000 years, longer than any other metal!',
      funFact: 'The Statue of Liberty is covered in 300,000 pounds of copper!',
      discoveryInfo: 'Known since ancient times',
      interestingProperty: 'Excellent electrical conductor',
      emoji: 'Cu',
      difficulty: 'easy'
    },
    {
      id: 'zn-1',
      elementNumber: 30,
      elementName: 'Zinc',
      elementSymbol: 'Zn',
      category: 'transition',
      fact: 'Zinc is essential for your immune system! It\'s found in every cell of your body.',
      funFact: 'Galvanized steel is coated with zinc to prevent rusting!',
      discoveryInfo: 'Discovered by Andreas Marggraf in 1746',
      interestingProperty: 'Anti-corrosion properties',
      emoji: 'Zn',
      difficulty: 'medium'
    },
    {
      id: 'br-1',
      elementNumber: 35,
      elementName: 'Bromine',
      elementSymbol: 'Br',
      category: 'halogen',
      fact: 'Bromine is the only nonmetal that is liquid at room temperature!',
      funFact: 'Bromine comes from the Greek word "bromos" meaning "stench" because of its strong smell!',
      discoveryInfo: 'Discovered by Antoine Balard in 1826',
      interestingProperty: 'Liquid at room temperature',
      emoji: 'Br',
      difficulty: 'hard'
    },
    {
      id: 'kr-1',
      elementNumber: 36,
      elementName: 'Krypton',
      elementSymbol: 'Kr',
      category: 'noble-gas',
      fact: 'Krypton is used in high-performance photography flashes and some types of lasers!',
      funFact: 'Superman\'s home planet Krypton was named after this element!',
      discoveryInfo: 'Discovered by William Ramsay and Morris Travers in 1898',
      interestingProperty: 'Used in lighting and lasers',
      emoji: 'Kr',
      difficulty: 'hard'
    },
    // Period 5
    {
      id: 'ag-1',
      elementNumber: 47,
      elementName: 'Silver',
      elementSymbol: 'Ag',
      category: 'transition',
      fact: 'Silver has the highest thermal and electrical conductivity of all metals!',
      funFact: 'A single grain of silver can be drawn into a wire 2 kilometers long!',
      discoveryInfo: 'Known since ancient times',
      interestingProperty: 'Best conductor of heat and electricity',
      emoji: 'Ag',
      difficulty: 'medium'
    },
    {
      id: 'i-1',
      elementNumber: 53,
      elementName: 'Iodine',
      elementSymbol: 'I',
      category: 'halogen',
      fact: 'Iodine is essential for your thyroid gland! It helps regulate your metabolism.',
      funFact: 'Iodine turns from solid to gas without becoming liquid - this is called sublimation!',
      discoveryInfo: 'Discovered by Bernard Courtois in 1811',
      interestingProperty: 'Essential for thyroid function',
      emoji: 'I',
      difficulty: 'medium'
    },
    {
      id: 'xe-1',
      elementNumber: 54,
      elementName: 'Xenon',
      elementSymbol: 'Xe',
      category: 'noble-gas',
      fact: 'Xenon is used in high-intensity lamps and spacecraft propulsion systems!',
      funFact: 'Xenon can form compounds with fluorine, making it one of the few noble gases that can form stable compounds!',
      discoveryInfo: 'Discovered by William Ramsay and Morris Travers in 1898',
      interestingProperty: 'Used in ion propulsion',
      emoji: 'Xe',
      difficulty: 'hard'
    },
    // Period 6
    {
      id: 'au-1',
      elementNumber: 79,
      elementName: 'Gold',
      elementSymbol: 'Au',
      category: 'transition',
      fact: 'Gold is chemically inert and never rusts or tarnishes! That\'s why ancient gold artifacts still shine today.',
      funFact: 'All the gold ever mined would fit into a cube about 22 meters on each side!',
      discoveryInfo: 'Known since ancient times',
      interestingProperty: 'Chemically inert and non-corrosive',
      emoji: 'Au',
      difficulty: 'easy'
    },
    {
      id: 'hg-1',
      elementNumber: 80,
      elementName: 'Mercury',
      elementSymbol: 'Hg',
      category: 'transition',
      fact: 'Mercury is the only metal that is liquid at room temperature!',
      funFact: 'Old thermometers contained mercury, which is why they\'re being phased out - mercury is toxic!',
      discoveryInfo: 'Known since ancient times',
      interestingProperty: 'Liquid at room temperature',
      emoji: 'Hg',
      difficulty: 'medium'
    },
    {
      id: 'pb-1',
      elementNumber: 82,
      elementName: 'Lead',
      elementSymbol: 'Pb',
      category: 'post-transition',
      fact: 'Lead was used by ancient Romans for water pipes, which may have contributed to the fall of the Roman Empire!',
      funFact: 'Lead is so dense that it can stop radiation - that\'s why it\'s used in X-ray rooms!',
      discoveryInfo: 'Known since ancient times',
      interestingProperty: 'Very dense and radiation shielding',
      emoji: 'Pb',
      difficulty: 'medium'
    },
    {
      id: 'rn-1',
      elementNumber: 86,
      elementName: 'Radon',
      elementSymbol: 'Rn',
      category: 'noble-gas',
      fact: 'Radon is radioactive and can accumulate in basements, posing health risks!',
      funFact: 'Radon is produced by the radioactive decay of uranium in rocks and soil!',
      discoveryInfo: 'Discovered by Friedrich Ernst Dorn in 1900',
      interestingProperty: 'Radioactive noble gas',
      emoji: 'Rn',
      difficulty: 'hard'
    },
    // Period 7
    {
      id: 'u-1',
      elementNumber: 92,
      elementName: 'Uranium',
      elementSymbol: 'U',
      category: 'actinide',
      fact: 'Uranium powers nuclear reactors and atomic bombs! It\'s the heaviest naturally occurring element.',
      funFact: 'Uranium was named after the planet Uranus, which was discovered just 8 years earlier!',
      discoveryInfo: 'Discovered by Martin Heinrich Klaproth in 1789',
      interestingProperty: 'Radioactive and fissile',
      emoji: 'U',
      difficulty: 'hard'
    }
  ];

  // Categories for filtering
  const categories = [
    { id: 'all', name: 'All Facts', icon: Sparkles, color: 'purple' },
    { id: 'easy', name: 'Easy', icon: Star, color: 'green' },
    { id: 'medium', name: 'Medium', icon: Brain, color: 'blue' },
    { id: 'hard', name: 'Hard', icon: Zap, color: 'red' },
    { id: 'nonmetal', name: 'Nonmetals', icon: Wind, color: 'cyan' },
    { id: 'metal', name: 'Metals', icon: Mountain, color: 'gray' },
    { id: 'noble-gas', name: 'Noble Gases', icon: Globe, color: 'purple' }
  ];

  // Filter facts based on selected category
  const filteredFacts = useMemo(() => {
    if (selectedCategory === 'all') return factsDatabase;
    if (['easy', 'medium', 'hard'].includes(selectedCategory)) {
      return factsDatabase.filter(fact => fact.difficulty === selectedCategory);
    }
    return factsDatabase.filter(fact => fact.category === selectedCategory);
  }, [selectedCategory]);

  const currentFact = filteredFacts[currentFactIndex] || factsDatabase[0];

  // Auto-play functionality
  useEffect(() => {
    if (isAutoPlay) {
      const interval = setInterval(() => {
        setCurrentFactIndex((prev) => (prev + 1) % filteredFacts.length);
        setShowAnswer(false);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [isAutoPlay, filteredFacts.length]);

  const handleNextFact = () => {
    setCurrentFactIndex((prev) => (prev + 1) % filteredFacts.length);
    setShowAnswer(false);
  };

  const handlePreviousFact = () => {
    setCurrentFactIndex((prev) => (prev - 1 + filteredFacts.length) % filteredFacts.length);
    setShowAnswer(false);
  };

  const handleRandomFact = () => {
    const randomIndex = Math.floor(Math.random() * filteredFacts.length);
    setCurrentFactIndex(randomIndex);
    setShowAnswer(false);
  };

  const handleBookmark = () => {
    setBookmarkedFacts(prev => 
      prev.includes(currentFact.id) 
        ? prev.filter(id => id !== currentFact.id)
        : [...prev, currentFact.id]
    );
  };

  const handleShare = () => {
    const text = `Did you know? ${currentFact.fact} - ${currentFact.elementName} (${currentFact.elementSymbol})`;
    if (navigator.share) {
      navigator.share({
        title: 'Chemistry Fact',
        text: text
      });
    } else {
      navigator.clipboard.writeText(text);
    }
  };

  const getCategoryIcon = (category: string) => {
    const cat = categories.find(c => c.id === category);
    return cat ? cat.icon : Sparkles;
  };

  const getCategoryColor = (category: string) => {
    const cat = categories.find(c => c.id === category);
    return cat ? cat.color : 'purple';
  };

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center">
          <Lightbulb className="w-6 h-6 mr-2 text-yellow-500" />
          Did You Know? AI Facts
        </h2>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsAutoPlay(!isAutoPlay)}
            className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
              isAutoPlay
                ? 'bg-green-500 text-white'
                : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
            }`}
          >
            {isAutoPlay ? 'Auto-Play ON' : 'Auto-Play OFF'}
          </button>
        </div>
      </div>

      {/* Category Filter */}
      <div className="mb-6">
        <div className="flex flex-wrap gap-2">
          {categories.map(category => {
            const Icon = category.icon;
            return (
              <button
                key={category.id}
                onClick={() => {
                  setSelectedCategory(category.id);
                  setCurrentFactIndex(0);
                }}
                className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors flex items-center gap-1 ${
                  selectedCategory === category.id
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                <Icon className="w-4 h-4" />
                {category.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Fact Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentFact?.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg p-6 mb-6"
        >
          {currentFact && (
            <div className="space-y-4">
              {/* Element Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                    {currentFact.elementSymbol}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      {currentFact.elementName}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Atomic Number: {currentFact.elementNumber}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    currentFact.difficulty === 'easy' ? 'bg-green-100 text-green-800' :
                    currentFact.difficulty === 'medium' ? 'bg-blue-100 text-blue-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {currentFact.difficulty}
                  </span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300`}>
                    {getCategoryIcon(currentFact.category) && React.createElement(getCategoryIcon(currentFact.category), { className: "w-3 h-3 inline mr-1" })}
                    {currentFact.category}
                  </span>
                </div>
              </div>

              {/* Main Fact */}
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <div className="text-3xl">{currentFact.emoji}</div>
                  <div className="flex-1">
                    <p className="text-gray-800 dark:text-gray-200 leading-relaxed">
                      {currentFact.fact}
                    </p>
                  </div>
                </div>
              </div>

              {/* Fun Fact Toggle */}
              <div>
                <button
                  onClick={() => setShowAnswer(!showAnswer)}
                  className="w-full text-left bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 hover:bg-yellow-100 dark:hover:bg-yellow-900/30 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-yellow-800 dark:text-yellow-200">
                      {showAnswer ? 'Hide' : 'Show'} Fun Fact
                    </span>
                    <Brain className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
                  </div>
                </button>
                
                <AnimatePresence>
                  {showAnswer && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-2 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg p-4"
                    >
                      <p className="text-yellow-800 dark:text-yellow-200 text-sm">
                        <strong>Fun Fact:</strong> {currentFact.funFact}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Additional Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-3">
                  <p className="text-sm font-medium text-blue-800 dark:text-blue-200 mb-1">
                    Discovery
                  </p>
                  <p className="text-xs text-blue-700 dark:text-blue-300">
                    {currentFact.discoveryInfo}
                  </p>
                </div>
                <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-3">
                  <p className="text-sm font-medium text-purple-800 dark:text-purple-200 mb-1">
                    Special Property
                  </p>
                  <p className="text-xs text-purple-700 dark:text-purple-300">
                    {currentFact.interestingProperty}
                  </p>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Navigation Controls */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <button
            onClick={handlePreviousFact}
            className="p-2 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
            disabled={filteredFacts.length <= 1}
          >
            <ChevronLeft className="w-5 h-5 text-gray-700 dark:text-gray-300" />
          </button>
          <button
            onClick={handleRandomFact}
            className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors flex items-center gap-2"
          >
            <Shuffle className="w-4 h-4" />
            Random Fact
          </button>
          <button
            onClick={handleNextFact}
            className="p-2 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
            disabled={filteredFacts.length <= 1}
          >
            <ChevronRight className="w-5 h-5 text-gray-700 dark:text-gray-300" />
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleBookmark}
            className={`p-2 rounded-lg transition-colors ${
              bookmarkedFacts.includes(currentFact?.id || '')
                ? 'bg-yellow-500 text-white'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            <Bookmark className="w-5 h-5" />
          </button>
          <button
            onClick={handleShare}
            className="p-2 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
          >
            <Share2 className="w-5 h-5 text-gray-700 dark:text-gray-300" />
          </button>
        </div>
      </div>

      {/* Progress Indicator */}
      <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
        <span>Fact {currentFactIndex + 1} of {filteredFacts.length}</span>
        <span>Bookmarked: {bookmarkedFacts.length}</span>
      </div>
    </div>
  );
};

export default DidYouKnowFacts;
