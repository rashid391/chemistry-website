import React from 'react';
import { Filter as FilterIcon } from 'lucide-react';

interface FilterProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

const Filter: React.FC<FilterProps> = ({ selectedCategory, onCategoryChange }) => {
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

  return (
    <div className="flex items-center space-x-2">
      <FilterIcon className="h-5 w-5 text-gray-500 dark:text-gray-400" />
      <select
        value={selectedCategory}
        onChange={(e) => onCategoryChange(e.target.value)}
        className="block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-300"
      >
        {categories.map((category) => (
          <option key={category.value} value={category.value}>
            {category.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Filter;
