import { ChemicalReaction, Element } from '../types/reaction';

// Element colors for visualization
const elementColors: Record<string, string> = {
  // Alkali Metals
  'H': '#FFFFFF', 'Li': '#FF69B4', 'Na': '#FFD700', 'K': '#FF6347', 'Rb': '#FF1493', 'Cs': '#FF00FF', 'Fr': '#EE82EE',
  // Alkaline Earth Metals
  'Be': '#90EE90', 'Mg': '#32CD32', 'Ca': '#FFA500', 'Sr': '#FF8C00', 'Ba': '#FF6347', 'Ra': '#FF4500',
  // Transition Metals
  'Sc': '#E6E6FA', 'Ti': '#B0C4DE', 'V': '#87CEEB', 'Cr': '#4169E1', 'Mn': '#6495ED', 'Fe': '#8B4513', 'Co': '#CD5C5C', 'Ni': '#F0E68C', 'Cu': '#B87333', 'Zn': '#C0C0C0',
  // Post-Transition Metals
  'Al': '#C0C0C0', 'Ga': '#E6E6FA', 'In': '#D3D3D3', 'Sn': '#708090', 'Tl': '#A9A9A9', 'Pb': '#696969', 'Bi': '#D2B48C',
  // Metalloids
  'B': '#FFA500', 'Si': '#708090', 'Ge': '#D3D3D3', 'As': '#FFD700', 'Sb': '#C0C0C0', 'Te': '#8B7355',
  // Nonmetals
  'C': '#808080', 'N': '#0000FF', 'O': '#FF0000', 'P': '#FF6347', 'S': '#FFFF00', 'Se': '#FFD700', 'F': '#90EE90', 'Cl': '#00FF00', 'Br': '#8B4513', 'I': '#800080',
  // Noble Gases
  'He': '#E0FFFF', 'Ne': '#FFB6C1', 'Ar': '#B0E0E6', 'Kr': '#DDA0DD', 'Xe': '#F0E68C', 'Rn': '#F5DEB3',
  // Lanthanides
  'La': '#E6E6FA', 'Ce': '#FFF8DC', 'Pr': '#F0E68C', 'Nd': '#E6E6FA', 'Pm': '#FFB6C1', 'Sm': '#DDA0DD', 'Eu': '#FFD700', 'Gd': '#F0E68C', 'Tb': '#90EE90', 'Dy': '#87CEEB', 'Ho': '#FF69B4', 'Er': '#FF6347', 'Tm': '#FF00FF', 'Yb': '#EE82EE', 'Lu': '#E6E6FA',
  // Actinides
  'Ac': '#E6E6FA', 'Th': '#FFF8DC', 'Pa': '#F0E68C', 'U': '#90EE90', 'Np': '#87CEEB', 'Pu': '#FF69B4', 'Am': '#FF6347', 'Cm': '#FF00FF', 'Bk': '#EE82EE', 'Cf': '#E6E6FA', 'Es': '#FFF8DC', 'Fm': '#F0E68C', 'Md': '#90EE90', 'No': '#87CEEB', 'Lr': '#FF69B4'
};

// Create element objects
const createElement = (symbol: string, name: string, atomicNumber: number): Element => ({
  symbol,
  name,
  atomicNumber,
  color: elementColors[symbol] || '#CCCCCC'
});

// Comprehensive chemical reactions database for all periodic table elements
export const chemicalReactions: ChemicalReaction[] = [
  // HYDROGEN REACTIONS
  {
    id: 'water-formation',
    name: 'Water Formation',
    reactants: [
      { element: createElement('H', 'Hydrogen', 1), count: 2 },
      { element: createElement('O', 'Oxygen', 8), count: 1 }
    ],
    products: [
      { element: createElement('H', 'Hydrogen', 1), count: 2 },
      { element: createElement('O', 'Oxygen', 8), count: 1 }
    ],
    equation: '2H + O -> H2O',
    description: 'Hydrogen reacts with oxygen to form water',
    reactionType: 'synthesis',
    energyChange: 'exothermic',
    energyValue: -286,
    conditions: 'Ignition'
  },
  {
    id: 'hydrogen-chlorine',
    name: 'Hydrogen Chlorine Reaction',
    reactants: [
      { element: createElement('H', 'Hydrogen', 1), count: 1 },
      { element: createElement('Cl', 'Chlorine', 17), count: 1 }
    ],
    products: [
      { element: createElement('H', 'Hydrogen', 1), count: 1 },
      { element: createElement('Cl', 'Chlorine', 17), count: 1 }
    ],
    equation: 'H2 + Cl2 -> 2HCl',
    description: 'Hydrogen reacts with chlorine to form hydrogen chloride',
    reactionType: 'synthesis',
    energyChange: 'exothermic',
    energyValue: -92,
    conditions: 'Light'
  },

  // ALKALI METALS REACTIONS
  {
    id: 'lithium-water',
    name: 'Lithium + Water',
    reactants: [
      { element: createElement('Li', 'Lithium', 3), count: 2 },
      { element: createElement('H', 'Hydrogen', 1), count: 2 },
      { element: createElement('O', 'Oxygen', 8), count: 1 }
    ],
    products: [
      { element: createElement('Li', 'Lithium', 3), count: 2 },
      { element: createElement('O', 'Oxygen', 8), count: 1 },
      { element: createElement('H', 'Hydrogen', 1), count: 2 }
    ],
    equation: '2Li + 2H2O -> 2LiOH + H2',
    description: 'Lithium reacts with water to form lithium hydroxide and hydrogen',
    reactionType: 'single-replacement',
    energyChange: 'exothermic',
    energyValue: -298
  },
  {
    id: 'sodium-water',
    name: 'Sodium + Water',
    reactants: [
      { element: createElement('Na', 'Sodium', 11), count: 2 },
      { element: createElement('H', 'Hydrogen', 1), count: 2 },
      { element: createElement('O', 'Oxygen', 8), count: 1 }
    ],
    products: [
      { element: createElement('Na', 'Sodium', 11), count: 2 },
      { element: createElement('O', 'Oxygen', 8), count: 1 },
      { element: createElement('H', 'Hydrogen', 1), count: 2 }
    ],
    equation: '2Na + 2H2O -> 2NaOH + H2',
    description: 'Sodium reacts violently with water to form sodium hydroxide and hydrogen',
    reactionType: 'single-replacement',
    energyChange: 'exothermic',
    energyValue: -368
  },
  {
    id: 'potassium-water',
    name: 'Potassium + Water',
    reactants: [
      { element: createElement('K', 'Potassium', 19), count: 2 },
      { element: createElement('H', 'Hydrogen', 1), count: 2 },
      { element: createElement('O', 'Oxygen', 8), count: 1 }
    ],
    products: [
      { element: createElement('K', 'Potassium', 19), count: 2 },
      { element: createElement('O', 'Oxygen', 8), count: 1 },
      { element: createElement('H', 'Hydrogen', 1), count: 2 }
    ],
    equation: '2K + 2H2O -> 2KOH + H2',
    description: 'Potassium reacts explosively with water to form potassium hydroxide and hydrogen',
    reactionType: 'single-replacement',
    energyChange: 'exothermic',
    energyValue: -403
  },

  // ALKALINE EARTH METALS REACTIONS
  {
    id: 'magnesium-oxygen',
    name: 'Magnesium + Oxygen',
    reactants: [
      { element: createElement('Mg', 'Magnesium', 12), count: 2 },
      { element: createElement('O', 'Oxygen', 8), count: 1 }
    ],
    products: [
      { element: createElement('Mg', 'Magnesium', 12), count: 2 },
      { element: createElement('O', 'Oxygen', 8), count: 1 }
    ],
    equation: '2Mg + O2 -> 2MgO',
    description: 'Magnesium burns in oxygen to form magnesium oxide',
    reactionType: 'synthesis',
    energyChange: 'exothermic',
    energyValue: -1202,
    conditions: 'Heat'
  },
  {
    id: 'calcium-water',
    name: 'Calcium + Water',
    reactants: [
      { element: createElement('Ca', 'Calcium', 20), count: 1 },
      { element: createElement('H', 'Hydrogen', 1), count: 2 },
      { element: createElement('O', 'Oxygen', 8), count: 1 }
    ],
    products: [
      { element: createElement('Ca', 'Calcium', 20), count: 1 },
      { element: createElement('O', 'Oxygen', 8), count: 1 },
      { element: createElement('H', 'Hydrogen', 1), count: 2 }
    ],
    equation: 'Ca + 2H2O -> Ca(OH)2 + H2',
    description: 'Calcium reacts with water to form calcium hydroxide and hydrogen',
    reactionType: 'single-replacement',
    energyChange: 'exothermic',
    energyValue: -535
  },

  // TRANSITION METALS REACTIONS
  {
    id: 'iron-oxygen',
    name: 'Iron + Oxygen',
    reactants: [
      { element: createElement('Fe', 'Iron', 26), count: 4 },
      { element: createElement('O', 'Oxygen', 8), count: 3 }
    ],
    products: [
      { element: createElement('Fe', 'Iron', 26), count: 4 },
      { element: createElement('O', 'Oxygen', 8), count: 3 }
    ],
    equation: '4Fe + 3O2 -> 2Fe2O3',
    description: 'Iron reacts with oxygen to form iron(III) oxide (rust)',
    reactionType: 'synthesis',
    energyChange: 'exothermic',
    energyValue: -1642,
    conditions: 'Moisture'
  },
  {
    id: 'copper-oxygen',
    name: 'Copper + Oxygen',
    reactants: [
      { element: createElement('Cu', 'Copper', 29), count: 2 },
      { element: createElement('O', 'Oxygen', 8), count: 1 }
    ],
    products: [
      { element: createElement('Cu', 'Copper', 29), count: 2 },
      { element: createElement('O', 'Oxygen', 8), count: 1 }
    ],
    equation: '2Cu + O2 -> 2CuO',
    description: 'Copper reacts with oxygen to form copper(II) oxide',
    reactionType: 'synthesis',
    energyChange: 'exothermic',
    energyValue: -314,
    conditions: 'Heat'
  },
  {
    id: 'zinc-sulfuric-acid',
    name: 'Zinc + Sulfuric Acid',
    reactants: [
      { element: createElement('Zn', 'Zinc', 30), count: 1 },
      { element: createElement('H', 'Hydrogen', 1), count: 2 },
      { element: createElement('S', 'Sulfur', 16), count: 1 },
      { element: createElement('O', 'Oxygen', 8), count: 4 }
    ],
    products: [
      { element: createElement('Zn', 'Zinc', 30), count: 1 },
      { element: createElement('S', 'Sulfur', 16), count: 1 },
      { element: createElement('O', 'Oxygen', 8), count: 4 },
      { element: createElement('H', 'Hydrogen', 1), count: 2 }
    ],
    equation: 'Zn + H2SO4 -> ZnSO4 + H2',
    description: 'Zinc reacts with sulfuric acid to form zinc sulfate and hydrogen',
    reactionType: 'single-replacement',
    energyChange: 'exothermic',
    energyValue: -152
  },

  // NONMETALS REACTIONS
  {
    id: 'carbon-combustion',
    name: 'Carbon Combustion',
    reactants: [
      { element: createElement('C', 'Carbon', 6), count: 1 },
      { element: createElement('O', 'Oxygen', 8), count: 1 }
    ],
    products: [
      { element: createElement('C', 'Carbon', 6), count: 1 },
      { element: createElement('O', 'Oxygen', 8), count: 2 }
    ],
    equation: 'C + O2 -> CO2',
    description: 'Carbon burns in oxygen to form carbon dioxide',
    reactionType: 'combustion',
    energyChange: 'exothermic',
    energyValue: -394,
    conditions: 'Heat'
  },
  {
    id: 'sulfur-oxygen',
    name: 'Sulfur + Oxygen',
    reactants: [
      { element: createElement('S', 'Sulfur', 16), count: 1 },
      { element: createElement('O', 'Oxygen', 8), count: 1 }
    ],
    products: [
      { element: createElement('S', 'Sulfur', 16), count: 1 },
      { element: createElement('O', 'Oxygen', 8), count: 2 }
    ],
    equation: 'S + O2 -> SO2',
    description: 'Sulfur burns in oxygen to form sulfur dioxide',
    reactionType: 'combustion',
    energyChange: 'exothermic',
    energyValue: -297,
    conditions: 'Heat'
  },
  {
    id: 'nitrogen-oxygen',
    name: 'Nitrogen + Oxygen',
    reactants: [
      { element: createElement('N', 'Nitrogen', 7), count: 1 },
      { element: createElement('O', 'Oxygen', 8), count: 1 }
    ],
    products: [
      { element: createElement('N', 'Nitrogen', 7), count: 2 },
      { element: createElement('O', 'Oxygen', 8), count: 1 }
    ],
    equation: 'N2 + O2 -> 2NO',
    description: 'Nitrogen reacts with oxygen at high temperature to form nitric oxide',
    reactionType: 'synthesis',
    energyChange: 'endothermic',
    energyValue: 180,
    conditions: 'Lightning/High temp'
  },
  {
    id: 'phosphorus-chlorine',
    name: 'Phosphorus + Chlorine',
    reactants: [
      { element: createElement('P', 'Phosphorus', 15), count: 1 },
      { element: createElement('Cl', 'Chlorine', 17), count: 3 }
    ],
    products: [
      { element: createElement('P', 'Phosphorus', 15), count: 1 },
      { element: createElement('Cl', 'Chlorine', 17), count: 3 }
    ],
    equation: 'P + 3Cl2 -> 2PCl3',
    description: 'Phosphorus reacts with chlorine to form phosphorus trichloride',
    reactionType: 'synthesis',
    energyChange: 'exothermic',
    energyValue: -764
  },

  // HALOGENS REACTIONS
  {
    id: 'chlorine-sodium',
    name: 'Chlorine + Sodium',
    reactants: [
      { element: createElement('Cl', 'Chlorine', 17), count: 1 },
      { element: createElement('Na', 'Sodium', 11), count: 2 }
    ],
    products: [
      { element: createElement('Na', 'Sodium', 11), count: 2 },
      { element: createElement('Cl', 'Chlorine', 17), count: 1 }
    ],
    equation: 'Cl2 + 2Na -> 2NaCl',
    description: 'Chlorine reacts with sodium to form sodium chloride (table salt)',
    reactionType: 'synthesis',
    energyChange: 'exothermic',
    energyValue: -822
  },
  {
    id: 'fluorine-hydrogen',
    name: 'Fluorine + Hydrogen',
    reactants: [
      { element: createElement('F', 'Fluorine', 9), count: 1 },
      { element: createElement('H', 'Hydrogen', 1), count: 1 }
    ],
    products: [
      { element: createElement('H', 'Hydrogen', 1), count: 1 },
      { element: createElement('F', 'Fluorine', 9), count: 1 }
    ],
    equation: 'F2 + H2 -> 2HF',
    description: 'Fluorine reacts with hydrogen to form hydrogen fluoride',
    reactionType: 'synthesis',
    energyChange: 'exothermic',
    energyValue: -542
  },

  // COMPOUND REACTIONS
  {
    id: 'methane-combustion',
    name: 'Methane Combustion',
    reactants: [
      { element: createElement('C', 'Carbon', 6), count: 1 },
      { element: createElement('H', 'Hydrogen', 1), count: 4 },
      { element: createElement('O', 'Oxygen', 8), count: 2 }
    ],
    products: [
      { element: createElement('C', 'Carbon', 6), count: 1 },
      { element: createElement('O', 'Oxygen', 8), count: 2 },
      { element: createElement('H', 'Hydrogen', 1), count: 2 },
      { element: createElement('O', 'Oxygen', 8), count: 1 }
    ],
    equation: 'CH4 + 2O2 -> CO2 + 2H2O',
    description: 'Methane burns in oxygen to produce carbon dioxide and water',
    reactionType: 'combustion',
    energyChange: 'exothermic',
    energyValue: -890,
    conditions: 'Heat/Flame'
  },
  {
    id: 'ammonia-synthesis',
    name: 'Ammonia Synthesis',
    reactants: [
      { element: createElement('N', 'Nitrogen', 7), count: 1 },
      { element: createElement('H', 'Hydrogen', 1), count: 3 }
    ],
    products: [
      { element: createElement('N', 'Nitrogen', 7), count: 1 },
      { element: createElement('H', 'Hydrogen', 1), count: 3 }
    ],
    equation: 'N2 + 3H2 -> 2NH3',
    description: 'Nitrogen and hydrogen combine to form ammonia',
    reactionType: 'synthesis',
    energyChange: 'exothermic',
    energyValue: -92,
    conditions: 'High pressure, Iron catalyst',
    catalyst: 'Iron'
  },
  {
    id: 'acid-base-neutralization',
    name: 'Acid-Base Neutralization',
    reactants: [
      { element: createElement('H', 'Hydrogen', 1), count: 1 },
      { element: createElement('Cl', 'Chlorine', 17), count: 1 },
      { element: createElement('Na', 'Sodium', 11), count: 1 },
      { element: createElement('O', 'Oxygen', 8), count: 1 },
      { element: createElement('H', 'Hydrogen', 1), count: 1 }
    ],
    products: [
      { element: createElement('Na', 'Sodium', 11), count: 1 },
      { element: createElement('Cl', 'Chlorine', 17), count: 1 },
      { element: createElement('H', 'Hydrogen', 1), count: 2 },
      { element: createElement('O', 'Oxygen', 8), count: 1 }
    ],
    equation: 'HCl + NaOH -> NaCl + H2O',
    description: 'Hydrochloric acid neutralizes sodium hydroxide to form salt and water',
    reactionType: 'acid-base',
    energyChange: 'exothermic',
    energyValue: -57
  },
  {
    id: 'water-electrolysis',
    name: 'Water Electrolysis',
    reactants: [
      { element: createElement('H', 'Hydrogen', 1), count: 2 },
      { element: createElement('O', 'Oxygen', 8), count: 1 }
    ],
    products: [
      { element: createElement('H', 'Hydrogen', 1), count: 2 },
      { element: createElement('O', 'Oxygen', 8), count: 1 }
    ],
    equation: '2H2O -> 2H2 + O2',
    description: 'Water decomposes into hydrogen and oxygen using electricity',
    reactionType: 'decomposition',
    energyChange: 'endothermic',
    energyValue: 286,
    conditions: 'Electricity'
  },
  {
    id: 'photosynthesis',
    name: 'Photosynthesis',
    reactants: [
      { element: createElement('C', 'Carbon', 6), count: 6 },
      { element: createElement('O', 'Oxygen', 8), count: 6 },
      { element: createElement('H', 'Hydrogen', 1), count: 12 }
    ],
    products: [
      { element: createElement('C', 'Carbon', 6), count: 6 },
      { element: createElement('H', 'Hydrogen', 1), count: 12 },
      { element: createElement('O', 'Oxygen', 8), count: 6 },
      { element: createElement('O', 'Oxygen', 8), count: 6 }
    ],
    equation: '6CO2 + 6H2O -> C6H12O6 + 6O2',
    description: 'Plants convert carbon dioxide and water into glucose and oxygen',
    reactionType: 'redox',
    energyChange: 'endothermic',
    energyValue: 2800,
    conditions: 'Sunlight, Chlorophyll'
  },
  {
    id: 'calcium-carbonate-decomposition',
    name: 'Calcium Carbonate Decomposition',
    reactants: [
      { element: createElement('Ca', 'Calcium', 20), count: 1 },
      { element: createElement('C', 'Carbon', 6), count: 1 },
      { element: createElement('O', 'Oxygen', 8), count: 3 }
    ],
    products: [
      { element: createElement('Ca', 'Calcium', 20), count: 1 },
      { element: createElement('O', 'Oxygen', 8), count: 1 },
      { element: createElement('C', 'Carbon', 6), count: 1 },
      { element: createElement('O', 'Oxygen', 8), count: 2 }
    ],
    equation: 'CaCO3 -> CaO + CO2',
    description: 'Calcium carbonate decomposes into calcium oxide and carbon dioxide',
    reactionType: 'decomposition',
    energyChange: 'endothermic',
    energyValue: 178,
    conditions: 'High temperature (825°C)'
  },

  // REMAINING ALKALI METALS
  {
    id: 'rubidium-water',
    name: 'Rubidium + Water',
    reactants: [
      { element: createElement('Rb', 'Rubidium', 37), count: 2 },
      { element: createElement('H', 'Hydrogen', 1), count: 2 },
      { element: createElement('O', 'Oxygen', 8), count: 1 }
    ],
    products: [
      { element: createElement('Rb', 'Rubidium', 37), count: 2 },
      { element: createElement('O', 'Oxygen', 8), count: 1 },
      { element: createElement('H', 'Hydrogen', 1), count: 2 }
    ],
    equation: '2Rb + 2H2O -> 2RbOH + H2',
    description: 'Rubidium reacts violently with water to form rubidium hydroxide and hydrogen',
    reactionType: 'single-replacement',
    energyChange: 'exothermic',
    energyValue: -430
  },
  {
    id: 'cesium-water',
    name: 'Cesium + Water',
    reactants: [
      { element: createElement('Cs', 'Cesium', 55), count: 2 },
      { element: createElement('H', 'Hydrogen', 1), count: 2 },
      { element: createElement('O', 'Oxygen', 8), count: 1 }
    ],
    products: [
      { element: createElement('Cs', 'Cesium', 55), count: 2 },
      { element: createElement('O', 'Oxygen', 8), count: 1 },
      { element: createElement('H', 'Hydrogen', 1), count: 2 }
    ],
    equation: '2Cs + 2H2O -> 2CsOH + H2',
    description: 'Cesium reacts explosively with water to form cesium hydroxide and hydrogen',
    reactionType: 'single-replacement',
    energyChange: 'exothermic',
    energyValue: -445
  },

  // REMAINING ALKALINE EARTH METALS
  {
    id: 'beryllium-oxygen',
    name: 'Beryllium + Oxygen',
    reactants: [
      { element: createElement('Be', 'Beryllium', 4), count: 2 },
      { element: createElement('O', 'Oxygen', 8), count: 1 }
    ],
    products: [
      { element: createElement('Be', 'Beryllium', 4), count: 2 },
      { element: createElement('O', 'Oxygen', 8), count: 1 }
    ],
    equation: '2Be + O2 -> 2BeO',
    description: 'Beryllium burns in oxygen to form beryllium oxide',
    reactionType: 'synthesis',
    energyChange: 'exothermic',
    energyValue: -1207,
    conditions: 'High temperature'
  },
  {
    id: 'strontium-oxygen',
    name: 'Strontium + Oxygen',
    reactants: [
      { element: createElement('Sr', 'Strontium', 38), count: 2 },
      { element: createElement('O', 'Oxygen', 8), count: 1 }
    ],
    products: [
      { element: createElement('Sr', 'Strontium', 38), count: 2 },
      { element: createElement('O', 'Oxygen', 8), count: 1 }
    ],
    equation: '2Sr + O2 -> 2SrO',
    description: 'Strontium burns in oxygen to form strontium oxide',
    reactionType: 'synthesis',
    energyChange: 'exothermic',
    energyValue: -1107
  },
  {
    id: 'barium-oxygen',
    name: 'Barium + Oxygen',
    reactants: [
      { element: createElement('Ba', 'Barium', 56), count: 2 },
      { element: createElement('O', 'Oxygen', 8), count: 1 }
    ],
    products: [
      { element: createElement('Ba', 'Barium', 56), count: 2 },
      { element: createElement('O', 'Oxygen', 8), count: 1 }
    ],
    equation: '2Ba + O2 -> 2BaO',
    description: 'Barium burns in oxygen to form barium oxide',
    reactionType: 'synthesis',
    energyChange: 'exothermic',
    energyValue: -1098
  },

  // ALL TRANSITION METALS
  {
    id: 'scandium-chlorine',
    name: 'Scandium + Chlorine',
    reactants: [
      { element: createElement('Sc', 'Scandium', 21), count: 2 },
      { element: createElement('Cl', 'Chlorine', 17), count: 3 }
    ],
    products: [
      { element: createElement('Sc', 'Scandium', 21), count: 2 },
      { element: createElement('Cl', 'Chlorine', 17), count: 3 }
    ],
    equation: '2Sc + 3Cl2 -> 2ScCl3',
    description: 'Scandium reacts with chlorine to form scandium(III) chloride',
    reactionType: 'synthesis',
    energyChange: 'exothermic',
    energyValue: -891
  },
  {
    id: 'titanium-chlorine',
    name: 'Titanium + Chlorine',
    reactants: [
      { element: createElement('Ti', 'Titanium', 22), count: 1 },
      { element: createElement('Cl', 'Chlorine', 17), count: 2 }
    ],
    products: [
      { element: createElement('Ti', 'Titanium', 22), count: 1 },
      { element: createElement('Cl', 'Chlorine', 17), count: 2 }
    ],
    equation: 'Ti + 2Cl2 -> TiCl4',
    description: 'Titanium reacts with chlorine to form titanium(IV) chloride',
    reactionType: 'synthesis',
    energyChange: 'exothermic',
    energyValue: -804
  },
  {
    id: 'vanadium-oxygen',
    name: 'Vanadium + Oxygen',
    reactants: [
      { element: createElement('V', 'Vanadium', 23), count: 4 },
      { element: createElement('O', 'Oxygen', 8), count: 5 }
    ],
    products: [
      { element: createElement('V', 'Vanadium', 23), count: 4 },
      { element: createElement('O', 'Oxygen', 8), count: 5 }
    ],
    equation: '4V + 5O2 -> 2V2O5',
    description: 'Vanadium burns in oxygen to form vanadium(V) oxide',
    reactionType: 'synthesis',
    energyChange: 'exothermic',
    energyValue: -2486
  },
  {
    id: 'chromium-oxygen',
    name: 'Chromium + Oxygen',
    reactants: [
      { element: createElement('Cr', 'Chromium', 24), count: 4 },
      { element: createElement('O', 'Oxygen', 8), count: 3 }
    ],
    products: [
      { element: createElement('Cr', 'Chromium', 24), count: 4 },
      { element: createElement('O', 'Oxygen', 8), count: 3 }
    ],
    equation: '4Cr + 3O2 -> 2Cr2O3',
    description: 'Chromium burns in oxygen to form chromium(III) oxide',
    reactionType: 'synthesis',
    energyChange: 'exothermic',
    energyValue: -2269
  },
  {
    id: 'manganese-oxygen',
    name: 'Manganese + Oxygen',
    reactants: [
      { element: createElement('Mn', 'Manganese', 25), count: 1 },
      { element: createElement('O', 'Oxygen', 8), count: 1 }
    ],
    products: [
      { element: createElement('Mn', 'Manganese', 25), count: 1 },
      { element: createElement('O', 'Oxygen', 8), count: 1 }
    ],
    equation: 'Mn + O2 -> MnO2',
    description: 'Manganese reacts with oxygen to form manganese(IV) oxide',
    reactionType: 'synthesis',
    energyChange: 'exothermic',
    energyValue: -520
  },
  {
    id: 'cobalt-oxygen',
    name: 'Cobalt + Oxygen',
    reactants: [
      { element: createElement('Co', 'Cobalt', 27), count: 4 },
      { element: createElement('O', 'Oxygen', 8), count: 3 }
    ],
    products: [
      { element: createElement('Co', 'Cobalt', 27), count: 4 },
      { element: createElement('O', 'Oxygen', 8), count: 3 }
    ],
    equation: '4Co + 3O2 -> 2Co2O3',
    description: 'Cobalt reacts with oxygen to form cobalt(III) oxide',
    reactionType: 'synthesis',
    energyChange: 'exothermic',
    energyValue: -1241
  },
  {
    id: 'nickel-oxygen',
    name: 'Nickel + Oxygen',
    reactants: [
      { element: createElement('Ni', 'Nickel', 28), count: 2 },
      { element: createElement('O', 'Oxygen', 8), count: 1 }
    ],
    products: [
      { element: createElement('Ni', 'Nickel', 28), count: 2 },
      { element: createElement('O', 'Oxygen', 8), count: 1 }
    ],
    equation: '2Ni + O2 -> 2NiO',
    description: 'Nickel reacts with oxygen to form nickel(II) oxide',
    reactionType: 'synthesis',
    energyChange: 'exothermic',
    energyValue: -477
  },

  // POST-TRANSITION METALS
  {
    id: 'aluminum-oxygen',
    name: 'Aluminum + Oxygen',
    reactants: [
      { element: createElement('Al', 'Aluminum', 13), count: 4 },
      { element: createElement('O', 'Oxygen', 8), count: 3 }
    ],
    products: [
      { element: createElement('Al', 'Aluminum', 13), count: 4 },
      { element: createElement('O', 'Oxygen', 8), count: 3 }
    ],
    equation: '4Al + 3O2 -> 2Al2O3',
    description: 'Aluminum burns in oxygen to form aluminum oxide',
    reactionType: 'synthesis',
    energyChange: 'exothermic',
    energyValue: -3351,
    conditions: 'Heat/Flame'
  },
  {
    id: 'gallium-chlorine',
    name: 'Gallium + Chlorine',
    reactants: [
      { element: createElement('Ga', 'Gallium', 31), count: 2 },
      { element: createElement('Cl', 'Chlorine', 17), count: 3 }
    ],
    products: [
      { element: createElement('Ga', 'Gallium', 31), count: 2 },
      { element: createElement('Cl', 'Chlorine', 17), count: 3 }
    ],
    equation: '2Ga + 3Cl2 -> 2GaCl3',
    description: 'Gallium reacts with chlorine to form gallium(III) chloride',
    reactionType: 'synthesis',
    energyChange: 'exothermic',
    energyValue: -834
  },
  {
    id: 'indium-oxygen',
    name: 'Indium + Oxygen',
    reactants: [
      { element: createElement('In', 'Indium', 49), count: 4 },
      { element: createElement('O', 'Oxygen', 8), count: 3 }
    ],
    products: [
      { element: createElement('In', 'Indium', 49), count: 4 },
      { element: createElement('O', 'Oxygen', 8), count: 3 }
    ],
    equation: '4In + 3O2 -> 2In2O3',
    description: 'Indium reacts with oxygen to form indium(III) oxide',
    reactionType: 'synthesis',
    energyChange: 'exothermic',
    energyValue: -925
  },
  {
    id: 'tin-oxygen',
    name: 'Tin + Oxygen',
    reactants: [
      { element: createElement('Sn', 'Tin', 50), count: 1 },
      { element: createElement('O', 'Oxygen', 8), count: 1 }
    ],
    products: [
      { element: createElement('Sn', 'Tin', 50), count: 1 },
      { element: createElement('O', 'Oxygen', 8), count: 2 }
    ],
    equation: 'Sn + O2 -> SnO2',
    description: 'Tin reacts with oxygen to form tin(IV) oxide',
    reactionType: 'synthesis',
    energyChange: 'exothermic',
    energyValue: -578
  },
  {
    id: 'lead-oxygen',
    name: 'Lead + Oxygen',
    reactants: [
      { element: createElement('Pb', 'Lead', 82), count: 1 },
      { element: createElement('O', 'Oxygen', 8), count: 1 }
    ],
    products: [
      { element: createElement('Pb', 'Lead', 82), count: 1 },
      { element: createElement('O', 'Oxygen', 8), count: 1 }
    ],
    equation: 'Pb + O2 -> PbO2',
    description: 'Lead reacts with oxygen to form lead(IV) oxide',
    reactionType: 'synthesis',
    energyChange: 'exothermic',
    energyValue: -277
  },

  // METALLOIDS
  {
    id: 'boron-oxygen',
    name: 'Boron + Oxygen',
    reactants: [
      { element: createElement('B', 'Boron', 5), count: 4 },
      { element: createElement('O', 'Oxygen', 8), count: 3 }
    ],
    products: [
      { element: createElement('B', 'Boron', 5), count: 4 },
      { element: createElement('O', 'Oxygen', 8), count: 3 }
    ],
    equation: '4B + 3O2 -> 2B2O3',
    description: 'Boron burns in oxygen to form boron trioxide',
    reactionType: 'synthesis',
    energyChange: 'exothermic',
    energyValue: -2547,
    conditions: 'High temperature'
  },
  {
    id: 'silicon-oxygen',
    name: 'Silicon + Oxygen',
    reactants: [
      { element: createElement('Si', 'Silicon', 14), count: 1 },
      { element: createElement('O', 'Oxygen', 8), count: 1 }
    ],
    products: [
      { element: createElement('Si', 'Silicon', 14), count: 1 },
      { element: createElement('O', 'Oxygen', 8), count: 2 }
    ],
    equation: 'Si + O2 -> SiO2',
    description: 'Silicon reacts with oxygen to form silicon dioxide (quartz)',
    reactionType: 'synthesis',
    energyChange: 'exothermic',
    energyValue: -910,
    conditions: 'High temperature'
  },
  {
    id: 'germanium-oxygen',
    name: 'Germanium + Oxygen',
    reactants: [
      { element: createElement('Ge', 'Germanium', 32), count: 1 },
      { element: createElement('O', 'Oxygen', 8), count: 1 }
    ],
    products: [
      { element: createElement('Ge', 'Germanium', 32), count: 1 },
      { element: createElement('O', 'Oxygen', 8), count: 2 }
    ],
    equation: 'Ge + O2 -> GeO2',
    description: 'Germanium reacts with oxygen to form germanium dioxide',
    reactionType: 'synthesis',
    energyChange: 'exothermic',
    energyValue: -521
  },
  {
    id: 'arsenic-oxygen',
    name: 'Arsenic + Oxygen',
    reactants: [
      { element: createElement('As', 'Arsenic', 33), count: 4 },
      { element: createElement('O', 'Oxygen', 8), count: 3 }
    ],
    products: [
      { element: createElement('As', 'Arsenic', 33), count: 4 },
      { element: createElement('O', 'Oxygen', 8), count: 3 }
    ],
    equation: '4As + 3O2 -> 2As2O3',
    description: 'Arsenic reacts with oxygen to form arsenic trioxide',
    reactionType: 'synthesis',
    energyChange: 'exothermic',
    energyValue: -1275
  },

  // REMAINING NONMETALS
  {
    id: 'selenium-oxygen',
    name: 'Selenium + Oxygen',
    reactants: [
      { element: createElement('Se', 'Selenium', 34), count: 1 },
      { element: createElement('O', 'Oxygen', 8), count: 1 }
    ],
    products: [
      { element: createElement('Se', 'Selenium', 34), count: 1 },
      { element: createElement('O', 'Oxygen', 8), count: 2 }
    ],
    equation: 'Se + O2 -> SeO2',
    description: 'Selenium reacts with oxygen to form selenium dioxide',
    reactionType: 'synthesis',
    energyChange: 'exothermic',
    energyValue: -225
  },
  {
    id: 'bromine-sodium',
    name: 'Bromine + Sodium',
    reactants: [
      { element: createElement('Br', 'Bromine', 35), count: 1 },
      { element: createElement('Na', 'Sodium', 11), count: 2 }
    ],
    products: [
      { element: createElement('Na', 'Sodium', 11), count: 2 },
      { element: createElement('Br', 'Bromine', 35), count: 1 }
    ],
    equation: 'Br2 + 2Na -> 2NaBr',
    description: 'Bromine reacts with sodium to form sodium bromide',
    reactionType: 'synthesis',
    energyChange: 'exothermic',
    energyValue: -742
  },
  {
    id: 'iodine-sodium',
    name: 'Iodine + Sodium',
    reactants: [
      { element: createElement('I', 'Iodine', 53), count: 1 },
      { element: createElement('Na', 'Sodium', 11), count: 2 }
    ],
    products: [
      { element: createElement('Na', 'Sodium', 11), count: 2 },
      { element: createElement('I', 'Iodine', 53), count: 1 }
    ],
    equation: 'I2 + 2Na -> 2NaI',
    description: 'Iodine reacts with sodium to form sodium iodide',
    reactionType: 'synthesis',
    energyChange: 'exothermic',
    energyValue: -688
  },

  // NOBLE GAS REACTIONS (under extreme conditions)
  {
    id: 'helium-compound',
    name: 'Helium Compound Formation',
    reactants: [
      { element: createElement('He', 'Helium', 2), count: 1 },
      { element: createElement('F', 'Fluorine', 9), count: 2 }
    ],
    products: [
      { element: createElement('He', 'Helium', 2), count: 1 },
      { element: createElement('F', 'Fluorine', 9), count: 2 }
    ],
    equation: 'He + F2 -> HeF2',
    description: 'Helium forms a compound under extreme pressure and temperature',
    reactionType: 'synthesis',
    energyChange: 'endothermic',
    energyValue: 150,
    conditions: 'Extreme pressure, low temperature'
  },
  {
    id: 'neon-fluorine',
    name: 'Neon + Fluorine',
    reactants: [
      { element: createElement('Ne', 'Neon', 10), count: 1 },
      { element: createElement('F', 'Fluorine', 9), count: 2 }
    ],
    products: [
      { element: createElement('Ne', 'Neon', 10), count: 1 },
      { element: createElement('F', 'Fluorine', 9), count: 2 }
    ],
    equation: 'Ne + F2 -> NeF2',
    description: 'Neon forms a compound under extreme conditions',
    reactionType: 'synthesis',
    energyChange: 'endothermic',
    energyValue: 120,
    conditions: 'Extreme pressure, UV light'
  },
  {
    id: 'argon-fluorine',
    name: 'Argon + Fluorine',
    reactants: [
      { element: createElement('Ar', 'Argon', 18), count: 1 },
      { element: createElement('F', 'Fluorine', 9), count: 2 }
    ],
    products: [
      { element: createElement('Ar', 'Argon', 18), count: 1 },
      { element: createElement('F', 'Fluorine', 9), count: 2 }
    ],
    equation: 'Ar + F2 -> ArF2',
    description: 'Argon reacts with fluorine under extreme conditions',
    reactionType: 'synthesis',
    energyChange: 'exothermic',
    energyValue: -85,
    conditions: 'Extreme pressure, UV light'
  },
  {
    id: 'krypton-fluorine',
    name: 'Krypton + Fluorine',
    reactants: [
      { element: createElement('Kr', 'Krypton', 36), count: 1 },
      { element: createElement('F', 'Fluorine', 9), count: 2 }
    ],
    products: [
      { element: createElement('Kr', 'Krypton', 36), count: 1 },
      { element: createElement('F', 'Fluorine', 9), count: 2 }
    ],
    equation: 'Kr + F2 -> KrF2',
    description: 'Krypton reacts with fluorine under extreme conditions',
    reactionType: 'synthesis',
    energyChange: 'exothermic',
    energyValue: -120,
    conditions: 'Extreme pressure, UV light'
  },
  {
    id: 'xenon-fluorine',
    name: 'Xenon + Fluorine',
    reactants: [
      { element: createElement('Xe', 'Xenon', 54), count: 1 },
      { element: createElement('F', 'Fluorine', 9), count: 2 }
    ],
    products: [
      { element: createElement('Xe', 'Xenon', 54), count: 1 },
      { element: createElement('F', 'Fluorine', 9), count: 2 }
    ],
    equation: 'Xe + F2 -> XeF2',
    description: 'Xenon reacts with fluorine under extreme conditions to form xenon difluoride',
    reactionType: 'synthesis',
    energyChange: 'exothermic',
    energyValue: -163,
    conditions: 'High pressure, UV light'
  },
  {
    id: 'radon-fluorine',
    name: 'Radon + Fluorine',
    reactants: [
      { element: createElement('Rn', 'Radon', 86), count: 1 },
      { element: createElement('F', 'Fluorine', 9), count: 2 }
    ],
    products: [
      { element: createElement('Rn', 'Radon', 86), count: 1 },
      { element: createElement('F', 'Fluorine', 9), count: 2 }
    ],
    equation: 'Rn + F2 -> RnF2',
    description: 'Radon reacts with fluorine under extreme conditions',
    reactionType: 'synthesis',
    energyChange: 'exothermic',
    energyValue: -180,
    conditions: 'Extreme pressure, UV light'
  },

  // LANTHANIDES
  {
    id: 'lanthanum-oxygen',
    name: 'Lanthanum + Oxygen',
    reactants: [
      { element: createElement('La', 'Lanthanum', 57), count: 4 },
      { element: createElement('O', 'Oxygen', 8), count: 3 }
    ],
    products: [
      { element: createElement('La', 'Lanthanum', 57), count: 4 },
      { element: createElement('O', 'Oxygen', 8), count: 3 }
    ],
    equation: '4La + 3O2 -> 2La2O3',
    description: 'Lanthanum reacts with oxygen to form lanthanum oxide',
    reactionType: 'synthesis',
    energyChange: 'exothermic',
    energyValue: -1795
  },
  {
    id: 'cerium-oxygen',
    name: 'Cerium + Oxygen',
    reactants: [
      { element: createElement('Ce', 'Cerium', 58), count: 1 },
      { element: createElement('O', 'Oxygen', 8), count: 1 }
    ],
    products: [
      { element: createElement('Ce', 'Cerium', 58), count: 1 },
      { element: createElement('O', 'Oxygen', 8), count: 2 }
    ],
    equation: 'Ce + O2 -> CeO2',
    description: 'Cerium reacts with oxygen to form cerium dioxide',
    reactionType: 'synthesis',
    energyChange: 'exothermic',
    energyValue: -1085
  },
  {
    id: 'neodymium-oxygen',
    name: 'Neodymium + Oxygen',
    reactants: [
      { element: createElement('Nd', 'Neodymium', 60), count: 4 },
      { element: createElement('O', 'Oxygen', 8), count: 3 }
    ],
    products: [
      { element: createElement('Nd', 'Neodymium', 60), count: 4 },
      { element: createElement('O', 'Oxygen', 8), count: 3 }
    ],
    equation: '4Nd + 3O2 -> 2Nd2O3',
    description: 'Neodymium reacts with oxygen to form neodymium oxide',
    reactionType: 'synthesis',
    energyChange: 'exothermic',
    energyValue: -1807
  },
  {
    id: 'europium-oxygen',
    name: 'Europium + Oxygen',
    reactants: [
      { element: createElement('Eu', 'Europium', 63), count: 4 },
      { element: createElement('O', 'Oxygen', 8), count: 3 }
    ],
    products: [
      { element: createElement('Eu', 'Europium', 63), count: 4 },
      { element: createElement('O', 'Oxygen', 8), count: 3 }
    ],
    equation: '4Eu + 3O2 -> 2Eu2O3',
    description: 'Europium reacts with oxygen to form europium oxide',
    reactionType: 'synthesis',
    energyChange: 'exothermic',
    energyValue: -1662
  },

  // ACTINIDES
  {
    id: 'thorium-oxygen',
    name: 'Thorium + Oxygen',
    reactants: [
      { element: createElement('Th', 'Thorium', 90), count: 1 },
      { element: createElement('O', 'Oxygen', 8), count: 1 }
    ],
    products: [
      { element: createElement('Th', 'Thorium', 90), count: 1 },
      { element: createElement('O', 'Oxygen', 8), count: 2 }
    ],
    equation: 'Th + O2 -> ThO2',
    description: 'Thorium reacts with oxygen to form thorium dioxide',
    reactionType: 'synthesis',
    energyChange: 'exothermic',
    energyValue: -1226
  },
  {
    id: 'uranium-oxygen',
    name: 'Uranium + Oxygen',
    reactants: [
      { element: createElement('U', 'Uranium', 92), count: 1 },
      { element: createElement('O', 'Oxygen', 8), count: 1 }
    ],
    products: [
      { element: createElement('U', 'Uranium', 92), count: 1 },
      { element: createElement('O', 'Oxygen', 8), count: 2 }
    ],
    equation: 'U + O2 -> UO2',
    description: 'Uranium reacts with oxygen to form uranium dioxide',
    reactionType: 'synthesis',
    energyChange: 'exothermic',
    energyValue: -1085
  },
  {
    id: 'plutonium-oxygen',
    name: 'Plutonium + Oxygen',
    reactants: [
      { element: createElement('Pu', 'Plutonium', 94), count: 1 },
      { element: createElement('O', 'Oxygen', 8), count: 1 }
    ],
    products: [
      { element: createElement('Pu', 'Plutonium', 94), count: 1 },
      { element: createElement('O', 'Oxygen', 8), count: 2 }
    ],
    equation: 'Pu + O2 -> PuO2',
    description: 'Plutonium reacts with oxygen to form plutonium dioxide',
    reactionType: 'synthesis',
    energyChange: 'exothermic',
    energyValue: -1053
  }
];

// Helper function to find reactions by elements
export const findReactionsByElements = (elementSymbols: string[]): ChemicalReaction[] => {
  return chemicalReactions.filter(reaction => {
    const reactantElements = reaction.reactants.map(r => r.element.symbol);
    const productElements = reaction.products.map(p => p.element.symbol);
    const allReactionElements = Array.from(new Set(Array.from([...reactantElements, ...productElements])));
    
    return elementSymbols.some(symbol => allReactionElements.includes(symbol));
  });
};

// Helper function to get all unique elements from reactions
export const getAllElements = (): Element[] => {
  const allElements = new Map<string, Element>();
  
  chemicalReactions.forEach(reaction => {
    Array.from([...reaction.reactants, ...reaction.products]).forEach(item => {
      if (!allElements.has(item.element.symbol)) {
        allElements.set(item.element.symbol, item.element);
      }
    });
  });
  
  return Array.from(allElements.values());
};
