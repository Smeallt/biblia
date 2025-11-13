import React from 'react';
import { Search, Sparkles } from 'lucide-react';

const SearchBar = ({ value, onChange }) => {
  return (
    <div className="max-w-4xl mx-auto mb-12 text-center">
      <h2 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-green-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
        Explora la Palabra
      </h2>
      <p className="text-xl text-gray-400 mb-8">Descubre versículos que transforman vidas</p>
      
      <div className="relative group">
        <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-blue-500 rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition-all"></div>
        <div className="relative backdrop-blur-md bg-white/10 rounded-2xl border border-green-500/30 p-2">
          <div className="flex items-center">
            <Search className="ml-4 text-green-400 w-6 h-6" />
            <input
              type="text"
              placeholder="Busca por tema, libro o versículo..."
              value={value}
              onChange={(e) => onChange(e.target.value)}
              className="flex-1 px-4 py-4 bg-transparent border-none focus:outline-none text-white placeholder-gray-500 text-lg"
            />
            <Sparkles className="mr-4 text-blue-400 w-6 h-6 animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchBar;