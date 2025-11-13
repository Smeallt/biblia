import React from 'react';
import { Heart } from 'lucide-react';
import VerseCard from './VerseCard';

const FavoritesView = ({ favoritos, onBack, onToggleFavorite, esFavorito }) => {
  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-4xl font-bold bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent mb-2">
            Tus Favoritos
          </h2>
          <p className="text-gray-400">Versículos que tocan tu corazón</p>
        </div>
        <button
          onClick={onBack}
          className="px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 rounded-full transition-all transform hover:scale-105 shadow-lg"
        >
          Explorar
        </button>
      </div>
      
      {favoritos.length === 0 ? (
        <div className="backdrop-blur-md bg-white/5 rounded-2xl shadow-xl p-12 text-center border border-green-500/20">
          <Heart className="w-20 h-20 text-green-400/30 mx-auto mb-4" />
          <h3 className="text-2xl font-semibold text-gray-300 mb-2">Sin favoritos aún</h3>
          <p className="text-gray-500">Comienza a guardar versículos que te inspiren</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {favoritos.map((fav, index) => (
            <VerseCard
              key={index}
              clave={fav.clave}
              texto={fav.texto}
              isFavorite={esFavorito(fav.clave)}
              onToggleFavorite={onToggleFavorite}
              showBookmark={true}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default FavoritesView;