import React from 'react';
import { Heart, Bookmark } from 'lucide-react';
import { formatearReferencia } from '../utils/helpers';

const VerseCard = ({ clave, texto, isFavorite, onToggleFavorite, showBookmark = false }) => {
  return (
    <div className="backdrop-blur-md bg-white/5 rounded-2xl shadow-xl p-6 border border-green-500/20 hover:border-green-500/40 transition-all transform hover:scale-[1.02]">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-3">
            {showBookmark && <Bookmark className="w-5 h-5 text-blue-400" />}
            <h3 className="text-xl font-semibold bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
              {formatearReferencia(clave)}
            </h3>
          </div>
          <p className="text-gray-300 leading-relaxed text-lg">{texto}</p>
        </div>
        <button
          onClick={() => onToggleFavorite(clave, texto)}
          className="ml-4 p-3 hover:bg-white/10 rounded-full transition-all transform hover:scale-110"
        >
          <Heart 
            className={`w-6 h-6 ${
              isFavorite 
                ? 'text-red-400 fill-red-400' 
                : 'text-gray-400'
            }`}
          />
        </button>
      </div>
    </div>
  );
};

export default VerseCard;