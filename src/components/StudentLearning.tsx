import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Video, FileText, GraduationCap, ChevronRight, PlayCircle } from 'lucide-react';

interface LearningContent {
  id: string;
  title: string;
  description: string;
  type: 'note' | 'video';
  content: string;
  videoUrl?: string;
  difficulty: 'easy' | 'medium' | 'hard';
  duration: string;
}

interface ClassContent {
  class: '10th' | '11th' | '12th';
  topics: {
    id: string;
    name: string;
    description: string;
    content: LearningContent[];
  }[];
}

const StudentLearning: React.FC = () => {
  const [selectedClass, setSelectedClass] = useState<'10th' | '11th' | '12th'>('10th');
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [selectedContent, setSelectedContent] = useState<LearningContent | null>(null);

  const classData: ClassContent[] = [
    {
      class: '10th',
      topics: [
        {
          id: 'basics',
          name: 'Chemistry Basics',
          description: 'Fundamental concepts of chemistry',
          content: [
            {
              id: 'matter',
              title: 'Matter and Its States',
              description: 'Understanding solid, liquid, and gas states',
              type: 'note',
              content: `# Matter and Its States

Matter is anything that has mass and occupies space. It exists in three main states:

## Solid State
- Fixed shape and volume
- Particles are closely packed
- Vibrational motion only
- Examples: Ice, wood, metal

## Liquid State
- Fixed volume but no fixed shape
- Particles are less tightly packed
- Can flow and take shape of container
- Examples: Water, milk, oil

## Gaseous State
- No fixed shape or volume
- Particles are far apart
- Random motion
- Examples: Oxygen, nitrogen, steam

## Changes of State
- **Melting**: Solid to Liquid
- **Freezing**: Liquid to Solid
- **Evaporation**: Liquid to Gas
- **Condensation**: Gas to Liquid
- **Sublimation**: Solid to Gas (Dry ice)

## Properties of Matter
- **Mass**: Amount of matter in an object
- **Volume**: Space occupied by matter
- **Density**: Mass per unit volume
- **Compressibility**: Ability to be compressed`,
              difficulty: 'easy',
              duration: '15 min'
            },
            {
              id: 'atoms-molecules',
              title: 'Atoms and Molecules',
              description: 'Basic building blocks of matter',
              type: 'video',
              content: 'Video content about atoms and molecules',
              videoUrl: 'https://example.com/atoms-video',
              difficulty: 'easy',
              duration: '20 min'
            },
            {
              id: 'elements-compounds',
              title: 'Elements and Compounds',
              description: 'Pure substances and mixtures',
              type: 'note',
              content: `# Elements and Compounds

## Elements
- Pure substances made of only one type of atom
- Cannot be broken down into simpler substances
- Represented by symbols (H, O, C, N)
- 118 known elements

## Compounds
- Made of two or more different elements chemically combined
- Fixed composition
- Can be broken down into elements
- Examples: H2O, CO2, NaCl

## Mixtures
- Two or more substances physically combined
- Variable composition
- Can be separated by physical methods
- Examples: Air, salt water, salad

## Chemical Formulas
- Show the composition of compounds
- H2O = 2 Hydrogen atoms + 1 Oxygen atom
- CO2 = 1 Carbon atom + 2 Oxygen atoms`,
              difficulty: 'medium',
              duration: '25 min'
            }
          ]
        },
        {
          id: 'periodic-table',
          name: 'Periodic Table',
          description: 'Introduction to periodic table organization',
          content: [
            {
              id: 'periodic-basics',
              title: 'Periodic Table Basics',
              description: 'Understanding the organization',
              type: 'note',
              content: `# Periodic Table Basics

## What is Periodic Table?
A tabular arrangement of chemical elements organized by atomic number, electron configuration, and recurring chemical properties.

## Structure
- **18 Groups** (vertical columns)
- **7 Periods** (horizontal rows)
- Elements arranged by increasing atomic number

## Groups
- **Group 1**: Alkali metals (1 valence electron)
- **Group 2**: Alkaline earth metals (2 valence electrons)
- **Groups 13-18**: Various properties
- **Group 18**: Noble gases (full outer shell)

## Periods
- **Period 1**: 2 elements (H, He)
- **Period 2**: 8 elements
- **Period 3**: 8 elements
- **Periods 4-7**: Transition metals included

## Trends
- **Atomic Radius**: Decreases across period, increases down group
- **Electronegativity**: Increases across period, decreases down group
- **Ionization Energy**: Increases across period, decreases down group`,
              difficulty: 'medium',
              duration: '30 min'
            }
          ]
        }
      ]
    },
    {
      class: '11th',
      topics: [
        {
          id: 'chemical-bonding',
          name: 'Chemical Bonding',
          description: 'Types of chemical bonds and molecular structure',
          content: [
            {
              id: 'ionic-bonds',
              title: 'Ionic Bonds',
              description: 'Electron transfer between atoms',
              type: 'note',
              content: `# Ionic Bonds

## Formation
- Transfer of electrons from metal to non-metal
- Formation of ions (cations and anions)
- Electrostatic attraction between oppositely charged ions

## Properties
- High melting and boiling points
- Conduct electricity when molten or dissolved
- Usually soluble in water
- Form crystalline solids

## Examples
- NaCl (Sodium chloride)
- MgO (Magnesium oxide)
- CaF2 (Calcium fluoride)

## Crystal Structure
- Regular arrangement of ions
- High coordination numbers
- Strong ionic interactions`,
              difficulty: 'medium',
              duration: '25 min'
            },
            {
              id: 'covalent-bonds',
              title: 'Covalent Bonds',
              description: 'Electron sharing between atoms',
              type: 'video',
              content: 'Video about covalent bonding',
              videoUrl: 'https://example.com/covalent-video',
              difficulty: 'medium',
              duration: '20 min'
            }
          ]
        },
        {
          id: 'organic-chemistry',
          name: 'Organic Chemistry Basics',
          description: 'Introduction to carbon compounds',
          content: [
            {
              id: 'hydrocarbons',
              title: 'Hydrocarbons',
              description: 'Compounds containing only carbon and hydrogen',
              type: 'note',
              content: `# Hydrocarbons

## Definition
Organic compounds containing only carbon and hydrogen atoms.

## Types
### Alkanes (CnH2n+2)
- Single bonds only
- Saturated hydrocarbons
- Examples: Methane (CH4), Ethane (C2H6)

### Alkenes (CnH2n)
- One or more double bonds
- Unsaturated hydrocarbons
- Examples: Ethene (C2H4), Propene (C3H6)

### Alkynes (CnH2n-2)
- One or more triple bonds
- Unsaturated hydrocarbons
- Examples: Ethyne (C2H2), Propyne (C3H4)

## Properties
- Nonpolar molecules
- Insoluble in water
- Lower boiling points than similar polar compounds
- Undergo combustion reactions`,
              difficulty: 'hard',
              duration: '35 min'
            }
          ]
        }
      ]
    },
    {
      class: '12th',
      topics: [
        {
          id: 'chemical-kinetics',
          name: 'Chemical Kinetics',
          description: 'Rate of chemical reactions',
          content: [
            {
              id: 'reaction-rate',
              title: 'Reaction Rate',
              description: 'Speed of chemical reactions',
              type: 'note',
              content: `# Reaction Rate

## Definition
Change in concentration of reactants or products per unit time.

## Mathematical Expression
Rate = -d[A]/dt = d[B]/dt

## Factors Affecting Rate
1. **Concentration**: Higher concentration = faster rate
2. **Temperature**: Higher temperature = faster rate
3. **Catalyst**: Increases rate without being consumed
4. **Surface area**: Larger surface area = faster rate
5. **Nature of reactants**: Reactivity varies

## Rate Laws
Rate = k[A]^m[B]^n

- k = rate constant
- m, n = reaction orders
- Overall order = m + n

## Collision Theory
- Molecules must collide to react
- Proper orientation required
- Sufficient energy needed
- Activation energy barrier`,
              difficulty: 'hard',
              duration: '40 min'
            }
          ]
        },
        {
          id: 'thermodynamics',
          name: 'Thermodynamics',
          description: 'Energy changes in chemical reactions',
          content: [
            {
              id: 'enthalpy',
              title: 'Enthalpy Changes',
              description: 'Heat content of chemical systems',
              type: 'note',
              content: `# Enthalpy Changes

## Enthalpy (H)
Heat content of a system at constant pressure.

## Enthalpy Change (H)
Heat absorbed or released during a reaction.

## Types of Enthalpy Changes
- **Exothermic**: H < 0 (heat released)
- **Endothermic**: H > 0 (heat absorbed)

## Standard Enthalpy of Formation
Hf° for formation of 1 mole of compound from elements

## Hess's Law
Total enthalpy change is independent of pathway.

## Calculations
H = Hf(products) - Hf(reactants)

## Applications
- Predicting reaction spontaneity
- Calculating energy requirements
- Designing chemical processes`,
              difficulty: 'hard',
              duration: '45 min'
            }
          ]
        }
      ]
    }
  ];

  const getCurrentClassData = () => {
    return classData.find(data => data.class === selectedClass);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'text-green-600 bg-green-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'hard': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getTypeIcon = (type: string) => {
    return type === 'video' ? Video : FileText;
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
          <GraduationCap className="w-6 h-6 mr-2" />
          Student Learning Mode
        </h2>
        
        {/* Class Selection */}
        <div className="flex space-x-2 mb-6">
          {(['10th', '11th', '12th'] as const).map((classLevel) => (
            <button
              key={classLevel}
              onClick={() => {
                setSelectedClass(classLevel);
                setSelectedTopic(null);
                setSelectedContent(null);
              }}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                selectedClass === classLevel
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              {classLevel} Class
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Topics List */}
          <div className="lg:col-span-1">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Topics</h3>
            <div className="space-y-2">
              {getCurrentClassData()?.topics.map((topic) => (
                <button
                  key={topic.id}
                  onClick={() => {
                    setSelectedTopic(topic.id);
                    setSelectedContent(null);
                  }}
                  className={`w-full text-left p-3 rounded-lg transition-colors ${
                    selectedTopic === topic.id
                      ? 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300'
                      : 'bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-gray-900 dark:text-white">{topic.name}</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{topic.description}</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-400" />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Content List */}
          <div className="lg:col-span-2">
            {selectedTopic ? (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  {getCurrentClassData()?.topics.find(t => t.id === selectedTopic)?.name}
                </h3>
                <div className="space-y-3">
                  {getCurrentClassData()?.topics
                    .find(t => t.id === selectedTopic)
                    ?.content.map((content) => (
                      <button
                        key={content.id}
                        onClick={() => setSelectedContent(content)}
                        className={`w-full text-left p-4 rounded-lg border transition-colors ${
                          selectedContent?.id === content.id
                            ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                            : 'border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500'
                        }`}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center mb-2">
                              {React.createElement(getTypeIcon(content.type), {
                                className: "w-4 h-4 mr-2 text-blue-500"
                              })}
                              <h4 className="font-medium text-gray-900 dark:text-white">
                                {content.title}
                              </h4>
                            </div>
                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                              {content.description}
                            </p>
                            <div className="flex items-center space-x-3 text-xs">
                              <span className={`px-2 py-1 rounded-full ${getDifficultyColor(content.difficulty)}`}>
                                {content.difficulty}
                              </span>
                              <span className="text-gray-500 dark:text-gray-400">
                                {content.duration}
                              </span>
                            </div>
                          </div>
                          <PlayCircle className="w-5 h-5 text-gray-400 mt-1" />
                        </div>
                      </button>
                    ))}
                </div>
              </div>
            ) : (
              <div className="text-center py-12">
                <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500 dark:text-gray-400">Select a topic to view content</p>
              </div>
            )}
          </div>
        </div>

        {/* Content Display */}
        <AnimatePresence>
          {selectedContent && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="mt-6 border-t border-gray-200 dark:border-gray-700 pt-6"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                  {selectedContent.title}
                </h3>
                <button
                  onClick={() => setSelectedContent(null)}
                  className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                >
                  ×
                </button>
              </div>
              
              {selectedContent.type === 'video' ? (
                <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-8 text-center">
                  <Video className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 dark:text-gray-400">Video content would be displayed here</p>
                  <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">
                    {selectedContent.videoUrl}
                  </p>
                </div>
              ) : (
                <div className="prose prose-gray dark:prose-invert max-w-none">
                  <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-6">
                    <pre className="whitespace-pre-wrap text-sm text-gray-700 dark:text-gray-300">
                      {selectedContent.content}
                    </pre>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default StudentLearning;
