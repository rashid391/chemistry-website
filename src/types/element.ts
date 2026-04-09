export interface Element {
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

export type Category = 
  | 'alkali-metal'
  | 'alkaline-earth'
  | 'transition-metal'
  | 'post-transition'
  | 'metalloid'
  | 'nonmetal'
  | 'halogen'
  | 'noble-gas'
  | 'lanthanide'
  | 'actinide';

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
  element: Element;
}

export interface ComparisonElement {
  element: Element;
  selected: boolean;
}
