import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calculator, Beaker, FlaskConical, TestTube, Atom, Weight, Thermometer, Droplets, Zap, Info, CheckCircle, AlertTriangle } from 'lucide-react';

interface CalculationResult {
  result: number;
  unit: string;
  formula: string;
  explanation: string;
}

const ChemistryCalculator: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'molarity' | 'stoichiometry' | 'dilution' | 'gas' | 'ph'>('molarity');
  const [calculations, setCalculations] = useState<CalculationResult[]>([]);

  // Molarity Calculator
  const [molarityData, setMolarityData] = useState({
    moles: '',
    volume: '',
    mass: '',
    molarMass: ''
  });

  // Stoichiometry Calculator
  const [stoichiometryData, setStoichiometryData] = useState({
    reactantA: '',
    reactantB: '',
    productA: '',
    coefficientA: '1',
    coefficientB: '1',
    coefficientProduct: '1'
  });

  // Dilution Calculator
  const [dilutionData, setDilutionData] = useState({
    initialConcentration: '',
    finalConcentration: '',
    finalVolume: ''
  });

  // Gas Laws Calculator
  const [gasData, setGasData] = useState({
    pressure: '',
    volume: '',
    temperature: '',
    moles: '',
    gasConstant: '0.0821'
  });

  // pH Calculator
  const [phData, setPhData] = useState({
    hConcentration: '',
    ohConcentration: '',
    acidConcentration: '',
    acidKa: '',
    baseConcentration: '',
    baseKb: ''
  });

  const calculateMolarity = () => {
    const { mass, molarMass, volume, moles } = molarityData;
    let result: CalculationResult | null = null;

    if (mass && molarMass && volume) {
      const calculatedMoles = parseFloat(mass) / parseFloat(molarMass);
      const molarity = calculatedMoles / parseFloat(volume);
      result = {
        result: molarity,
        unit: 'M',
        formula: `M = ${mass}g / (${molarMass}g/mol × ${volume}L)`,
        explanation: `First convert mass to moles: ${mass}g ÷ ${molarMass}g/mol = ${calculatedMoles.toFixed(3)} mol. Then calculate molarity: ${calculatedMoles.toFixed(3)} mol ÷ ${volume}L = ${molarity.toFixed(3)} M`
      };
    } else if (moles && volume) {
      const molarity = parseFloat(moles) / parseFloat(volume);
      result = {
        result: molarity,
        unit: 'M',
        formula: `M = ${moles}mol / ${volume}L`,
        explanation: `Molarity = moles of solute ÷ volume of solution in liters = ${moles} ÷ ${volume} = ${molarity.toFixed(3)} M`
      };
    }

    if (result) {
      setCalculations([...calculations, result]);
    }
  };

  const calculateDilution = () => {
    const { initialConcentration, finalConcentration, finalVolume } = dilutionData;
    
    if (initialConcentration && finalConcentration && finalVolume) {
      const initialVolume = (parseFloat(finalConcentration) * parseFloat(finalVolume)) / parseFloat(initialConcentration);
      const result: CalculationResult = {
        result: initialVolume,
        unit: 'L',
        formula: `C1V1 = C2V2 => V1 = (C2 × V2) / C1`,
        explanation: `Initial volume needed: (${finalConcentration}M × ${finalVolume}L) ÷ ${initialConcentration}M = ${initialVolume.toFixed(3)}L = ${(initialVolume * 1000).toFixed(1)}mL`
      };
      setCalculations([...calculations, result]);
    }
  };

  const calculateGasLaws = () => {
    const { pressure, volume, temperature, moles, gasConstant } = gasData;
    
    if (pressure && volume && temperature) {
      const calculatedMoles = (parseFloat(pressure) * parseFloat(volume)) / (parseFloat(gasConstant) * parseFloat(temperature));
      const result: CalculationResult = {
        result: calculatedMoles,
        unit: 'mol',
        formula: `PV = nRT => n = PV / RT`,
        explanation: `Using ideal gas law: n = (${pressure}atm × ${volume}L) ÷ (${gasConstant}L·atm/mol·K × ${temperature}K) = ${calculatedMoles.toFixed(3)} mol`
      };
      setCalculations([...calculations, result]);
    } else if (moles && temperature && pressure) {
      const calculatedVolume = (parseFloat(moles) * parseFloat(gasConstant) * parseFloat(temperature)) / parseFloat(pressure);
      const result: CalculationResult = {
        result: calculatedVolume,
        unit: 'L',
        formula: `PV = nRT => V = nRT / P`,
        explanation: `Volume = (${moles}mol × ${gasConstant}L·atm/mol·K × ${temperature}K) ÷ ${pressure}atm = ${calculatedVolume.toFixed(3)}L`
      };
      setCalculations([...calculations, result]);
    }
  };

  const calculatepH = () => {
    const { hConcentration, ohConcentration } = phData;
    
    if (hConcentration) {
      const pH = -Math.log10(parseFloat(hConcentration));
      const result: CalculationResult = {
        result: pH,
        unit: 'pH',
        formula: `pH = -log[H+]`,
        explanation: `pH = -log(${hConcentration}M) = ${pH.toFixed(2)}. This solution is ${pH < 7 ? 'acidic' : pH > 7 ? 'basic' : 'neutral'}`
      };
      setCalculations([...calculations, result]);
    } else if (ohConcentration) {
      const pOH = -Math.log10(parseFloat(ohConcentration));
      const pH = 14 - pOH;
      const result: CalculationResult = {
        result: pH,
        unit: 'pH',
        formula: `pH = 14 - pOH = 14 - (-log[OH-])`,
        explanation: `pOH = -log(${ohConcentration}M) = ${pOH.toFixed(2)}, so pH = 14 - ${pOH.toFixed(2)} = ${pH.toFixed(2)}. This solution is ${pH < 7 ? 'acidic' : pH > 7 ? 'basic' : 'neutral'}`
      };
      setCalculations([...calculations, result]);
    }
  };

  const clearCalculations = () => {
    setCalculations([]);
  };

  const renderMolarityCalculator = () => (
    <div className="space-y-6">
      <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-300 mb-2">Molarity Calculator</h3>
        <p className="text-sm text-blue-700 dark:text-blue-300">Calculate the concentration of solutions in moles per liter (M)</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Mass of Solute (g)
          </label>
          <input
            type="number"
            value={molarityData.mass}
            onChange={(e) => setMolarityData({...molarityData, mass: e.target.value})}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            placeholder="Enter mass in grams"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Molar Mass (g/mol)
          </label>
          <input
            type="number"
            value={molarityData.molarMass}
            onChange={(e) => setMolarityData({...molarityData, molarMass: e.target.value})}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            placeholder="Enter molar mass"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Moles of Solute (mol)
          </label>
          <input
            type="number"
            value={molarityData.moles}
            onChange={(e) => setMolarityData({...molarityData, moles: e.target.value})}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            placeholder="Enter moles"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Volume of Solution (L)
          </label>
          <input
            type="number"
            value={molarityData.volume}
            onChange={(e) => setMolarityData({...molarityData, volume: e.target.value})}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            placeholder="Enter volume in liters"
          />
        </div>
      </div>

      <button
        onClick={calculateMolarity}
        className="w-full px-4 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
      >
        <Calculator className="w-5 h-5" />
        Calculate Molarity
      </button>
    </div>
  );

  const renderDilutionCalculator = () => (
    <div className="space-y-6">
      <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-green-900 dark:text-green-300 mb-2">Dilution Calculator</h3>
        <p className="text-sm text-green-700 dark:text-green-300">Calculate how much stock solution you need for dilution</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Initial Concentration (M)
          </label>
          <input
            type="number"
            value={dilutionData.initialConcentration}
            onChange={(e) => setDilutionData({...dilutionData, initialConcentration: e.target.value})}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            placeholder="Stock concentration"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Final Concentration (M)
          </label>
          <input
            type="number"
            value={dilutionData.finalConcentration}
            onChange={(e) => setDilutionData({...dilutionData, finalConcentration: e.target.value})}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            placeholder="Desired concentration"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Final Volume (L)
          </label>
          <input
            type="number"
            value={dilutionData.finalVolume}
            onChange={(e) => setDilutionData({...dilutionData, finalVolume: e.target.value})}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            placeholder="Total volume needed"
          />
        </div>
      </div>

      <button
        onClick={calculateDilution}
        className="w-full px-4 py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
      >
        <FlaskConical className="w-5 h-5" />
        Calculate Dilution
      </button>
    </div>
  );

  const renderGasCalculator = () => (
    <div className="space-y-6">
      <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-purple-900 dark:text-purple-300 mb-2">Ideal Gas Law Calculator</h3>
        <p className="text-sm text-purple-700 dark:text-purple-300">Calculate gas properties using PV = nRT</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Pressure (atm)
          </label>
          <input
            type="number"
            value={gasData.pressure}
            onChange={(e) => setGasData({...gasData, pressure: e.target.value})}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            placeholder="Enter pressure"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Volume (L)
          </label>
          <input
            type="number"
            value={gasData.volume}
            onChange={(e) => setGasData({...gasData, volume: e.target.value})}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            placeholder="Enter volume"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Temperature (K)
          </label>
          <input
            type="number"
            value={gasData.temperature}
            onChange={(e) => setGasData({...gasData, temperature: e.target.value})}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            placeholder="Enter temperature in Kelvin"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Moles (mol)
          </label>
          <input
            type="number"
            value={gasData.moles}
            onChange={(e) => setGasData({...gasData, moles: e.target.value})}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            placeholder="Enter moles"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Gas Constant (R)
          </label>
          <select
            value={gasData.gasConstant}
            onChange={(e) => setGasData({...gasData, gasConstant: e.target.value})}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          >
            <option value="0.0821">0.0821 L·atm/mol·K</option>
            <option value="8.314">8.314 J/mol·K</option>
            <option value="0.08314">0.08314 L·bar/mol·K</option>
          </select>
        </div>
      </div>

      <button
        onClick={calculateGasLaws}
        className="w-full px-4 py-3 bg-purple-500 hover:bg-purple-600 text-white rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
      >
        <Atom className="w-5 h-5" />
        Calculate Gas Properties
      </button>
    </div>
  );

  const renderpHCalculator = () => (
    <div className="space-y-6">
      <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg">
        <h3 className="text-lg font-semibold text-red-900 dark:text-red-300 mb-2">pH Calculator</h3>
        <p className="text-sm text-red-700 dark:text-red-300">Calculate pH from H+ or OH- concentration</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            [H+] Concentration (M)
          </label>
          <input
            type="number"
            step="1e-10"
            value={phData.hConcentration}
            onChange={(e) => setPhData({...phData, hConcentration: e.target.value})}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            placeholder="e.g., 1e-7"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            [OH-] Concentration (M)
          </label>
          <input
            type="number"
            step="1e-10"
            value={phData.ohConcentration}
            onChange={(e) => setPhData({...phData, ohConcentration: e.target.value})}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            placeholder="e.g., 1e-7"
          />
        </div>
      </div>

      <button
        onClick={calculatepH}
        className="w-full px-4 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
      >
        <TestTube className="w-5 h-5" />
        Calculate pH
      </button>
    </div>
  );

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6"
      >
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Chemistry Calculator</h2>
          <p className="text-gray-600 dark:text-gray-300">Practical chemistry calculations for students and professionals</p>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap gap-2 border-b border-gray-200 dark:border-gray-700">
          {[
            { id: 'molarity', name: 'Molarity', icon: Beaker },
            { id: 'dilution', name: 'Dilution', icon: FlaskConical },
            { id: 'gas', name: 'Gas Laws', icon: Atom },
            { id: 'ph', name: 'pH', icon: TestTube }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 font-medium transition-colors flex items-center gap-2 ${
                activeTab === tab.id
                  ? 'text-blue-600 border-b-2 border-blue-600 dark:text-blue-400'
                  : 'text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.name}
            </button>
          ))}
        </div>

        {/* Calculator Content */}
        <div className="min-h-[400px]">
          {activeTab === 'molarity' && renderMolarityCalculator()}
          {activeTab === 'dilution' && renderDilutionCalculator()}
          {activeTab === 'gas' && renderGasCalculator()}
          {activeTab === 'ph' && renderpHCalculator()}
        </div>

        {/* Results Section */}
        {calculations.length > 0 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Calculation Results</h3>
              <button
                onClick={clearCalculations}
                className="px-3 py-1 text-sm bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 rounded-lg transition-colors"
              >
                Clear All
              </button>
            </div>

            <div className="space-y-3 max-h-96 overflow-y-auto">
              {calculations.map((calc, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                    <div className="flex-1">
                      <div className="font-semibold text-gray-900 dark:text-white">
                        {calc.result.toFixed(4)} {calc.unit}
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-300 font-mono mt-1">
                        {calc.formula}
                      </div>
                      <div className="text-sm text-gray-700 dark:text-gray-300 mt-2">
                        {calc.explanation}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Tips Section */}
        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <Info className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-1" />
            <div>
              <h4 className="font-semibold text-blue-900 dark:text-blue-300">Pro Tips:</h4>
              <ul className="text-sm text-blue-800 dark:text-blue-300 mt-2 space-y-1">
                <li>Always use SI units (Liters for volume, Kelvin for temperature, atmospheres for pressure)</li>
                <li>For pH calculations, remember that [H+][OH-] = 1×10^-14 at 25°C</li>
                <li>When calculating molarity, make sure to convert mass to moles first</li>
                <li>For dilution calculations: C1V1 = C2V2 (concentration × volume is conserved)</li>
              </ul>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ChemistryCalculator;
