import React from 'react';
import { TrendingUp, Heart } from 'lucide-react';
import { formatearReferencia } from '../utils/helpers';

const TrendingSection = ({ verses, versiculos }) => {
  return (
    <div className="max-w-5xl mx-auto mb-12">
      <div className="flex items-center gap-2 mb-6">
        <TrendingUp className="w-6 h-6 text-green-400" />
        <h3 className="text-2xl font-bold text-gray-200">Populares Ahora</h3>
      </div>
      <div className="grid md:grid-cols-3 gap-4">
        {verses.map((item, idx) => (
          <div key={idx} className="backdrop-blur-md bg-gradient-to-br from-green-500/10 to-blue-500/10 rounded-xl p-5 border border-green-500/20 hover:border-green-500/40 transition-all transform hover:scale-105 cursor-pointer">
            <div className="flex items-center justify-between mb-3">
              <span className="text-blue-400 font-semibold">{formatearReferencia(item.ref)}</span>
              <div className="flex items-center gap-1 text-sm text-gray-400">
                <Heart className="w-4 h-4 fill-red-400 text-red-400" />
                <span>{item.likes}</span>
              </div>
            </div>
            <p className="text-gray-300 text-sm">{versiculos[item.ref]}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrendingSection;