import React, { useRef, useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { Element } from '../types/element';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface TrendsGraphProps {
  elements: Element[];
  className?: string;
}

const TrendsGraph: React.FC<TrendsGraphProps> = ({ elements, className = '' }) => {
  const [selectedProperty, setSelectedProperty] = useState<'radius' | 'mass' | 'density'>('radius');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const chartRef = useRef<ChartJS<'line'>>(null);

  // Generate atomic radius data (approximate values in pm)
  const getAtomicRadius = (element: Element): number => {
    const radiusData: Record<number, number> = {
      1: 53, 2: 31, 3: 167, 4: 112, 5: 87, 6: 67, 7: 56, 8: 48, 9: 42, 10: 38,
      11: 190, 12: 145, 13: 118, 14: 111, 15: 106, 16: 102, 17: 99, 18: 71,
      19: 243, 20: 194, 21: 184, 22: 176, 23: 171, 24: 166, 25: 161, 26: 156, 27: 152, 28: 149, 29: 145, 30: 142, 31: 136, 32: 132, 33: 122, 34: 116, 35: 114, 36: 117,
      37: 265, 38: 219, 39: 212, 40: 206, 41: 200, 42: 190, 43: 190, 44: 185, 45: 180, 46: 180, 47: 179, 48: 176, 49: 170, 50: 155, 51: 145, 52: 140, 53: 140, 54: 139, 55: 152, 56: 148, 57: 183, 58: 182, 59: 182, 60: 181, 61: 180, 62: 180, 63: 180, 64: 179, 65: 177, 66: 176, 67: 176, 68: 175, 69: 175, 70: 174, 71: 174, 72: 173, 73: 173, 74: 172, 75: 171, 76: 170, 77: 170, 78: 169, 79: 169, 80: 168, 81: 168, 82: 167, 83: 166, 84: 165, 85: 165, 86: 164,
      87: 298, 88: 283, 89: 182, 90: 176, 91: 161, 92: 156, 93: 155, 94: 152, 95: 153, 96: 151, 97: 150, 98: 150, 99: 150, 100: 150, 101: 150, 102: 150, 103: 150, 104: 150, 105: 150, 106: 150, 107: 150, 108: 150, 109: 150, 110: 150, 111: 150, 112: 150, 113: 150, 114: 150, 115: 150, 116: 150, 117: 150, 118: 150
    };
    return radiusData[element.number] || 150;
  };

  // Generate density data (approximate values in g/cm³)
  const getDensity = (element: Element): number => {
    const densityData: Record<number, number> = {
      1: 0.09, 2: 0.18, 3: 0.53, 4: 1.85, 5: 2.34, 6: 2.26, 7: 1.25, 8: 1.43, 9: 1.70, 10: 0.90,
      11: 0.97, 12: 1.74, 13: 2.70, 14: 2.33, 15: 1.82, 16: 2.07, 17: 3.21, 18: 1.78,
      19: 0.86, 20: 1.55, 21: 3.00, 22: 4.51, 23: 6.00, 24: 7.19, 25: 7.21, 26: 7.87, 27: 8.90, 28: 8.91, 29: 8.96, 30: 7.13, 31: 5.91, 32: 5.32, 33: 5.72, 34: 4.79, 35: 3.12, 36: 3.74,
      37: 1.53, 38: 2.59, 39: 4.47, 40: 6.52, 41: 8.57, 42: 10.28, 43: 11.50, 44: 12.41, 45: 12.45, 46: 12.02, 47: 10.50, 48: 8.65, 49: 7.31, 50: 7.31, 51: 6.69, 52: 7.27, 53: 4.93, 54: 4.93, 55: 1.93, 56: 3.51, 57: 6.15, 58: 6.90, 59: 6.90, 60: 7.01, 61: 7.16, 62: 7.35, 63: 7.52, 64: 7.90, 65: 8.23, 66: 8.55, 67: 8.90, 68: 9.07, 69: 9.32, 70: 9.68, 71: 10.07, 72: 10.50, 73: 10.67, 74: 11.72, 75: 12.41, 76: 12.45, 77: 12.37, 78: 12.02, 79: 11.85, 80: 11.85, 81: 11.72, 82: 11.34, 83: 11.73, 84: 12.45, 85: 11.85, 86: 11.40,
      87: 5.50, 88: 5.50, 89: 10.07, 90: 11.72, 91: 15.37, 92: 19.84, 93: 20.20, 94: 20.20, 95: 20.20, 96: 20.20, 97: 20.20, 98: 20.20, 99: 20.20, 100: 20.20, 101: 20.20, 102: 20.20, 103: 20.20, 104: 20.20, 105: 20.20, 106: 20.20, 107: 20.20, 108: 20.20, 109: 20.20, 110: 20.20, 111: 20.20, 112: 20.20, 113: 20.20, 114: 20.20, 115: 20.20, 116: 20.20, 117: 20.20, 118: 20.20
    };
    return densityData[element.number] || 10;
  };

  // Filter elements by category
  const filteredElements = selectedCategory === 'all' 
    ? elements 
    : elements.filter(el => el.category === selectedCategory);

  // Prepare chart data
  const chartData = {
    labels: filteredElements.map(el => el.symbol),
    datasets: [
      {
        label: selectedProperty === 'radius' ? 'Atomic Radius (pm)' : 
               selectedProperty === 'mass' ? 'Atomic Mass (u)' : 
               'Density (g/cm³)',
        data: filteredElements.map(el => 
          selectedProperty === 'radius' ? getAtomicRadius(el) :
          selectedProperty === 'mass' ? el.mass :
          getDensity(el)
        ),
        borderColor: selectedProperty === 'radius' ? 'rgb(59, 130, 246)' :
                   selectedProperty === 'mass' ? 'rgb(16, 185, 129)' :
                   'rgb(245, 158, 11)',
        backgroundColor: selectedProperty === 'radius' ? 'rgba(59, 130, 246, 0.1)' :
                       selectedProperty === 'mass' ? 'rgba(16, 185, 129, 0.1)' :
                       'rgba(245, 158, 11, 0.1)',
        borderWidth: 2,
        fill: true,
        tension: 0.4,
        pointRadius: 4,
        pointHoverRadius: 6,
        pointBackgroundColor: selectedProperty === 'radius' ? 'rgb(59, 130, 246)' :
                             selectedProperty === 'mass' ? 'rgb(16, 185, 129)' :
                             'rgb(245, 158, 11)',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
          color: '#374151',
          font: {
            size: 12,
            weight: 'bold' as const
          }
        }
      },
      title: {
        display: true,
        text: `Periodic Trends: ${selectedProperty === 'radius' ? 'Atomic Radius' : 
                         selectedProperty === 'mass' ? 'Atomic Mass' : 
                         'Density'} vs Atomic Number`,
        color: '#111827',
        font: {
          size: 16,
          weight: 'bold' as const
        }
      },
      tooltip: {
        callbacks: {
          title: (context: any) => {
            const index = context[0].dataIndex;
            const element = filteredElements[index];
            return `${element.name} (${element.symbol})`;
          },
          label: (context: any) => {
            const index = context.dataIndex;
            const element = filteredElements[index];
            const value = context.parsed.y;
            return [
              `Atomic Number: ${element.number}`,
              `${selectedProperty === 'radius' ? 'Atomic Radius' : 
                selectedProperty === 'mass' ? 'Atomic Mass' : 
                'Density'}: ${value.toFixed(2)}${selectedProperty === 'radius' ? ' pm' : 
                                 selectedProperty === 'mass' ? ' u' : ' g/cm³'}`,
              `Category: ${element.category}`
            ];
          }
        }
      }
    },
    scales: {
      x: {
        title: {
          display: true,
          text: 'Atomic Number',
          color: '#374151',
          font: {
            size: 12,
            weight: 'bold' as const
          }
        },
        ticks: {
          color: '#6B7280',
          maxTicksLimit: 20
        },
        grid: {
          color: 'rgba(156, 163, 175, 0.2)'
        }
      },
      y: {
        title: {
          display: true,
          text: selectedProperty === 'radius' ? 'Atomic Radius (pm)' : 
                 selectedProperty === 'mass' ? 'Atomic Mass (u)' : 
                 'Density (g/cm³)',
          color: '#374151',
          font: {
            size: 12,
            weight: 'bold' as const
          }
        },
        ticks: {
          color: '#6B7280'
        },
        grid: {
          color: 'rgba(156, 163, 175, 0.2)'
        }
      }
    },
    interaction: {
      intersect: false,
      mode: 'index' as const
    }
  };

  const categories = [
    { value: 'all', label: 'All Elements' },
    { value: 'alkali-metal', label: 'Alkali Metals' },
    { value: 'alkaline-earth', label: 'Alkaline Earth' },
    { value: 'transition-metal', label: 'Transition Metals' },
    { value: 'post-transition', label: 'Post-Transition' },
    { value: 'metalloid', label: 'Metalloids' },
    { value: 'nonmetal', label: 'Nonmetals' },
    { value: 'halogen', label: 'Halogens' },
    { value: 'noble-gas', label: 'Noble Gases' },
    { value: 'lanthanide', label: 'Lanthanides' },
    { value: 'actinide', label: 'Actinides' },
  ];

  const properties = [
    { value: 'radius', label: 'Atomic Radius', color: 'blue' },
    { value: 'mass', label: 'Atomic Mass', color: 'green' },
    { value: 'density', label: 'Density', color: 'yellow' },
  ];

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 ${className}`}>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
          Periodic Trends Visualization
        </h2>
        
        {/* Controls */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Property
            </label>
            <div className="flex gap-2">
              {properties.map((prop) => (
                <button
                  key={prop.value}
                  onClick={() => setSelectedProperty(prop.value as any)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    selectedProperty === prop.value
                      ? prop.color === 'blue' ? 'bg-blue-500 text-white' :
                        prop.color === 'green' ? 'bg-green-500 text-white' :
                        'bg-yellow-500 text-white'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                >
                  {prop.label}
                </button>
              ))}
            </div>
          </div>
          
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Category Filter
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {categories.map((cat) => (
                <option key={cat.value} value={cat.value}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Chart */}
        <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4" style={{ height: '400px' }}>
          <Line ref={chartRef} data={chartData} options={chartOptions} />
        </div>

        {/* Statistics */}
        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3">
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Elements Shown</p>
            <p className="text-lg font-semibold text-gray-900 dark:text-white">
              {filteredElements.length}
            </p>
          </div>
          <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3">
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Min Value</p>
            <p className="text-lg font-semibold text-gray-900 dark:text-white">
              {Math.min(...chartData.datasets[0].data).toFixed(1)}
            </p>
          </div>
          <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3">
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Max Value</p>
            <p className="text-lg font-semibold text-gray-900 dark:text-white">
              {Math.max(...chartData.datasets[0].data).toFixed(1)}
            </p>
          </div>
          <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3">
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Average</p>
            <p className="text-lg font-semibold text-gray-900 dark:text-white">
              {(chartData.datasets[0].data.reduce((a, b) => a + b, 0) / chartData.datasets[0].data.length).toFixed(1)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrendsGraph;
