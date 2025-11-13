import React from 'react';
import { BookOpen } from 'lucide-react';

const BookCard = ({ libro, onClick }) => {
  return (
    <div
      onClick={() => onClick(libro)}
      className="group relative backdrop-blur-md bg-white/5 rounded-2xl p-6 border border-green-500/20 hover:border-green-500/50 transition-all transform hover:scale-105 cursor-pointer overflow-hidden"
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${libro.color} opacity-0 group-hover:opacity-10 transition-all`}></div>
      <div className="relative">
        <div className="flex items-center justify-between mb-4">
          <BookOpen className="w-8 h-8 text-green-400 group-hover:text-green-300 transition-colors" />
          <span className="text-xs px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30">
            {libro.testamento}
          </span>
        </div>
        <h3 className="text-xl font-bold text-white mb-2 group-hover:bg-gradient-to-r group-hover:from-green-400 group-hover:to-blue-400 group-hover:bg-clip-text group-hover:text-transparent transition-all">
          {libro.nombre}
        </h3>
        <p className="text-gray-400 text-sm">{libro.capitulos} capítulos</p>
      </div>
    </div>
  );
};

export default BookCard;