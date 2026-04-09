import React from 'react';
import { Search, Mic } from 'lucide-react';

interface SearchBarProps {
  searchTerm: string;
  onSearchChange: (term: string) => void;
  onVoiceSearch: () => void;
  isListening: boolean;
}

const SearchBar: React.FC<SearchBarProps> = ({
  searchTerm,
  onSearchChange,
  onVoiceSearch,
  isListening,
}) => {
  return (
    <div className="relative">
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <Search className="h-5 w-5 text-gray-400" />
      </div>
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Search elements by name or symbol..."
        className="block w-full pl-10 pr-12 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-300"
      />
      <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
        <button
          onClick={onVoiceSearch}
          disabled={isListening}
          className={`p-1 rounded-md transition-colors duration-200 ${
            isListening
              ? 'bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-400 animate-pulse'
              : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'
          }`}
          title={isListening ? 'Listening...' : 'Voice search'}
        >
          {isListening ? <Mic className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
        </button>
      </div>
    </div>
  );
};

export default SearchBar;
