import { Element } from '../types/element';

export interface ChemistryApiResponse {
  success: boolean;
  data?: any;
  error?: string;
}

export interface MoleculeData {
  formula: string;
  name: string;
  molecularWeight: number;
  structure: string;
  bonds: BondData[];
  atoms: AtomData[];
}

export interface BondData {
  atom1: string;
  atom2: string;
  order: number;
  length: number;
}

export interface AtomData {
  element: string;
  position: [number, number, number];
  charge: number;
}

export interface ReactionData {
  equation: string;
  name: string;
  type: string;
  reactants: string[];
  products: string[];
  conditions: string;
  energyChange: number;
}

class ChemistryApiService {
  private baseUrl: string;
  private apiKey: string;

  constructor() {
    // Using open chemistry APIs
    this.baseUrl = 'https://pubchem.ncbi.nlm.nih.gov/rest/pug';
    this.apiKey = process.env.REACT_APP_CHEMISTRY_API_KEY || '';
  }

  // Get element information from external API
  async getElementInfo(elementSymbol: string): Promise<ChemistryApiResponse> {
    try {
      const response = await fetch(
        `${this.baseUrl}/element/${elementSymbol}/JSON`
      );
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return { success: true, data };
    } catch (error) {
      console.error('Error fetching element info:', error);
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Unknown error' 
      };
    }
  }

  // Get molecule structure
  async getMoleculeStructure(formula: string): Promise<ChemistryApiResponse> {
    try {
      // Using Open Babel API or similar
      const response = await fetch(
        `https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/name/${formula}/JSON`
      );
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return { success: true, data };
    } catch (error) {
      console.error('Error fetching molecule structure:', error);
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Unknown error' 
      };
    }
  }

  // Get chemical reaction information
  async getReactionInfo(reactionId: string): Promise<ChemistryApiResponse> {
    try {
      // Mock reaction data - in production, use real chemistry API
      const mockReactions: Record<string, ReactionData> = {
        'combustion_methane': {
          equation: 'CH4 + 2O2 -> CO2 + 2H2O',
          name: 'Combustion of Methane',
          type: 'Combustion',
          reactants: ['CH4', 'O2'],
          products: ['CO2', 'H2O'],
          conditions: 'Heat, Spark',
          energyChange: -890.3
        },
        'synthesis_ammonia': {
          equation: 'N2 + 3H2 -> 2NH3',
          name: 'Haber-Bosch Process',
          type: 'Synthesis',
          reactants: ['N2', 'H2'],
          products: ['NH3'],
          conditions: 'High pressure, Iron catalyst, 450°C',
          energyChange: -92.4
        }
      };

      const data = mockReactions[reactionId];
      if (data) {
        return { success: true, data };
      } else {
        return { success: false, error: 'Reaction not found' };
      }
    } catch (error) {
      console.error('Error fetching reaction info:', error);
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Unknown error' 
      };
    }
  }

  // Get periodic trends data
  async getPeriodicTrends(property: string): Promise<ChemistryApiResponse> {
    try {
      // Mock trends data - in production, use real API
      const trendsData = {
        atomic_radius: {
          values: [53, 31, 167, 112, 87, 67, 56, 48, 42, 38],
          unit: 'pm',
          description: 'Atomic radius values for first 10 elements'
        },
        electronegativity: {
          values: [2.20, 3.44, 0.98, 1.57, 2.04, 2.55, 3.04, 3.44, 3.98, 4.00],
          unit: 'Pauling scale',
          description: 'Electronegativity values for first 10 elements'
        },
        ionization_energy: {
          values: [1312, 2372, 520, 900, 800, 1086, 1402, 1314, 1681, 2080],
          unit: 'kJ/mol',
          description: 'First ionization energy values for first 10 elements'
        }
      };

      const data = trendsData[property as keyof typeof trendsData];
      if (data) {
        return { success: true, data };
      } else {
        return { success: false, error: 'Property not found' };
      }
    } catch (error) {
      console.error('Error fetching periodic trends:', error);
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Unknown error' 
      };
    }
  }

  // Get compound properties
  async getCompoundProperties(formula: string): Promise<ChemistryApiResponse> {
    try {
      const response = await fetch(
        `https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/name/${formula}/property/IsomericSMILES,MolecularWeight,IUPACName/JSON`
      );
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return { success: true, data };
    } catch (error) {
      console.error('Error fetching compound properties:', error);
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Unknown error' 
      };
    }
  }

  // Search for compounds
  async searchCompounds(query: string): Promise<ChemistryApiResponse> {
    try {
      const response = await fetch(
        `${this.baseUrl}/compound/name/${query}/cids/JSON`
      );
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return { success: true, data };
    } catch (error) {
      console.error('Error searching compounds:', error);
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Unknown error' 
      };
    }
  }

  // Get molecular weight
  async getMolecularWeight(formula: string): Promise<ChemistryApiResponse> {
    try {
      const response = await fetch(
        `${this.baseUrl}/compound/name/${formula}/property/MolecularWeight/JSON`
      );
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      return { success: true, data };
    } catch (error) {
      console.error('Error fetching molecular weight:', error);
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Unknown error' 
      };
    }
  }

  // Get 2D structure image
  async getStructureImage(formula: string): Promise<string> {
    try {
      const imageUrl = `${this.baseUrl}/compound/name/${formula}/PNG`;
      return imageUrl;
    } catch (error) {
      console.error('Error getting structure image:', error);
      return '';
    }
  }

  // Batch API calls for multiple elements
  async getMultipleElementsInfo(elements: string[]): Promise<ChemistryApiResponse> {
    try {
      const promises = elements.map(element => 
        this.getElementInfo(element)
      );
      
      const results = await Promise.allSettled(promises);
      const successfulResults = results
        .filter((result): result is PromiseFulfilledResult<ChemistryApiResponse> => 
          result.status === 'fulfilled' && result.value.success
        )
        .map(result => result.value.data);
      
      return { success: true, data: successfulResults };
    } catch (error) {
      console.error('Error fetching multiple elements:', error);
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Unknown error' 
      };
    }
  }

  // Real-time data simulation (for demo purposes)
  async getRealTimeData(elementSymbol: string): Promise<ChemistryApiResponse> {
    try {
      // Simulate real-time atomic data
      const mockRealTimeData = {
        timestamp: new Date().toISOString(),
        element: elementSymbol,
        temperature: 298.15, // Kelvin
        pressure: 1.01325, // Bar
        state: 'stable',
        energy: Math.random() * 100,
        vibration: Math.random() * 10
      };
      
      return { success: true, data: mockRealTimeData };
    } catch (error) {
      console.error('Error getting real-time data:', error);
      return { 
        success: false, 
        error: error instanceof Error ? error.message : 'Unknown error' 
      };
    }
  }
}

export const chemistryApi = new ChemistryApiService();
