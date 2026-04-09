export interface Element {
  symbol: string;
  name: string;
  atomicNumber: number;
  color: string;
}

export interface Reactant {
  element: Element;
  count: number;
}

export interface Product {
  element: Element;
  count: number;
}

export interface ChemicalReaction {
  id: string;
  name: string;
  reactants: Reactant[];
  products: Product[];
  equation: string;
  description: string;
  reactionType: 'synthesis' | 'decomposition' | 'single-replacement' | 'double-replacement' | 'combustion' | 'acid-base' | 'redox';
  energyChange: 'exothermic' | 'endothermic';
  energyValue?: number; // in kJ/mol
  conditions?: string;
  catalyst?: string;
}

export interface AnimatedMolecule {
  id: string;
  formula: string;
  color: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetX?: number;
  targetY?: number;
  isReactant: boolean;
  opacity: number;
}
