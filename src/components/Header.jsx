import React from 'react';
import { BookOpen, Sparkles, Heart, User, LogOut } from 'lucide-react';

const Header = ({ usuario, onLoginClick, onLogout, onFavoritesClick }) => {
  return (
    <header className="relative backdrop-blur-md bg-black/30 border-b border-green-500/20 shadow-xl">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <BookOpen className="w-10 h-10 text-green-400" />
              <Sparkles className="w-4 h-4 text-blue-400 absolute -top-1 -right-1 animate-pulse" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
                Biblia Virtual
              </h1>
              <p className="text-xs text-gray-400">Tu conexión espiritual digital</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            {usuario ? (
              <>
                <button
                  onClick={onFavoritesClick}
                  className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 rounded-full transition-all transform hover:scale-105 shadow-lg"
                >
                  <Heart className="w-5 h-5" />
                  <span className="hidden md:inline">Favoritos</span>
                </button>
                <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full shadow-lg">
                  <User className="w-5 h-5" />
                  <span className="hidden md:inline">{usuario.nombre}</span>
                </div>
                <button
                  onClick={onLogout}
                  className="p-2 hover:bg-white/10 rounded-full transition-all"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </>
            ) : (
              <button
                onClick={onLoginClick}
                className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 rounded-full transition-all transform hover:scale-105 shadow-lg"
              >
                <User className="w-5 h-5" />
                <span>Entrar</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;