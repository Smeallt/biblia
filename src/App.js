import React, { useState, useEffect } from 'react';
import { 
  Search, Heart, BookOpen, User, LogOut, Sparkles, 
  Bookmark, TrendingUp, Zap, X, Menu 
} from 'lucide-react';
import { bibliaData, versesTrending } from './data/bibliaData';

function App() {
  const [usuario, setUsuario] = useState(null);
  const [mostrarLogin, setMostrarLogin] = useState(false);
  const [busqueda, setBusqueda] = useState('');
  const [resultados, setResultados] = useState([]);
  const [favoritos, setFavoritos] = useState([]);
  const [vistaActual, setVistaActual] = useState('inicio');
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Cargar favoritos del localStorage
  useEffect(() => {
    if (usuario) {
      const favoritosGuardados = localStorage.getItem(`favoritos_${usuario.email}`);
      if (favoritosGuardados) {
        setFavoritos(JSON.parse(favoritosGuardados));
      }
    } else {
      setFavoritos([]);
    }
  }, [usuario]);

  // Login
  const handleLogin = () => {
    if (email && password) {
      setUsuario({ email, nombre: email.split('@')[0] });
      setMostrarLogin(false);
      setEmail('');
      setPassword('');
    }
  };

  // Logout
  const handleLogout = () => {
    setUsuario(null);
    setFavoritos([]);
  };

  // Búsqueda
  const buscarPasaje = (termino) => {
    setBusqueda(termino);
    if (termino.length < 2) {
      setResultados([]);
      return;
    }

    const resultadosEncontrados = [];
    Object.keys(bibliaData.versiculos).forEach(clave => {
      const versiculo = bibliaData.versiculos[clave];
      if (versiculo.toLowerCase().includes(termino.toLowerCase()) || 
          clave.toLowerCase().includes(termino.toLowerCase())) {
        resultadosEncontrados.push({ clave, texto: versiculo });
      }
    });
    setResultados(resultadosEncontrados);
  };

  // Toggle favorito
  const toggleFavorito = (clave, texto) => {
    if (!usuario) {
      alert('Debes iniciar sesión para guardar favoritos');
      return;
    }

    const existe = favoritos.some(f => f.clave === clave);
    let nuevosFavoritos;

    if (existe) {
      nuevosFavoritos = favoritos.filter(f => f.clave !== clave);
    } else {
      nuevosFavoritos = [...favoritos, { clave, texto, fecha: new Date().toISOString() }];
    }

    setFavoritos(nuevosFavoritos);
    localStorage.setItem(`favoritos_${usuario.email}`, JSON.stringify(nuevosFavoritos));
  };

  const esFavorito = (clave) => favoritos.some(f => f.clave === clave);

  const formatearReferencia = (clave) => {
    const [libro, capitulo, versiculo] = clave.split('-');
    return `${libro.replace(/-/g, ' ')} ${capitulo}:${versiculo}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-green-900 to-blue-900 text-white">
      {/* Efectos de fondo animados */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-green-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-emerald-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse delay-2000"></div>
      </div>

      {/* Header */}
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
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-3">
              {usuario ? (
                <>
                  <button
                    onClick={() => setVistaActual('favoritos')}
                    className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 rounded-full transition-all transform hover:scale-105 shadow-lg"
                  >
                    <Heart className="w-5 h-5" />
                    <span>Favoritos</span>
                  </button>
                  <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full shadow-lg">
                    <User className="w-5 h-5" />
                    <span>{usuario.nombre}</span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="p-2 hover:bg-white/10 rounded-full transition-all"
                  >
                    <LogOut className="w-5 h-5" />
                  </button>
                </>
              ) : (
                <button
                  onClick={() => setMostrarLogin(true)}
                  className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 rounded-full transition-all transform hover:scale-105 shadow-lg"
                >
                  <User className="w-5 h-5" />
                  <span>Entrar</span>
                </button>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2"
              onClick={() => setMenuAbierto(!menuAbierto)}
            >
              {menuAbierto ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {menuAbierto && (
            <div className="md:hidden mt-4 space-y-2">
              {usuario ? (
                <>
                  <button
                    onClick={() => {
                      setVistaActual('favoritos');
                      setMenuAbierto(false);
                    }}
                    className="w-full flex items-center gap-2 px-4 py-2 bg-green-600 rounded-lg"
                  >
                    <Heart className="w-5 h-5" />
                    Mis Favoritos
                  </button>
                  <div className="flex items-center gap-2 px-4 py-2 bg-blue-600 rounded-lg">
                    <User className="w-5 h-5" />
                    {usuario.nombre}
                  </div>
                  <button
                    onClick={() => {
                      handleLogout();
                      setMenuAbierto(false);
                    }}
                    className="w-full flex items-center gap-2 px-4 py-2 bg-red-600 rounded-lg"
                  >
                    <LogOut className="w-5 h-5" />
                    Cerrar Sesión
                  </button>
                </>
              ) : (
                <button
                  onClick={() => {
                    setMostrarLogin(true);
                    setMenuAbierto(false);
                  }}
                  className="w-full flex items-center gap-2 px-4 py-2 bg-blue-600 rounded-lg"
                >
                  <User className="w-5 h-5" />
                  Iniciar Sesión
                </button>
              )}
            </div>
          )}
        </div>
      </header>

      {/* Modal de Login */}
      {mostrarLogin && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl shadow-2xl p-8 w-full max-w-md border border-green-500/30 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-blue-500/5"></div>
            <div className="relative">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-3xl font-bold bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
                    Bienvenido
                  </h2>
                  <p className="text-gray-400 text-sm">Inicia tu viaje espiritual</p>
                </div>
                <button
                  onClick={() => setMostrarLogin(false)}
                  className="p-2 hover:bg-white/10 rounded-full transition-all"
                >
                  <Zap className="w-6 h-6" />
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-700/50 border border-green-500/30 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-white placeholder-gray-500"
                    placeholder="tu@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Contraseña
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-700/50 border border-green-500/30 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-white placeholder-gray-500"
                    placeholder="••••••••"
                  />
                </div>
                <button
                  onClick={handleLogin}
                  className="w-full bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-500 hover:to-blue-500 text-white font-semibold py-3 rounded-xl transition-all transform hover:scale-105 shadow-lg"
                >
                  Iniciar Sesión
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Contenido Principal */}
      <main className="container mx-auto px-4 py-8 relative">
        {vistaActual === 'favoritos' ? (
          // Vista de Favoritos
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-4xl font-bold bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent mb-2">
                  Tus Favoritos
                </h2>
                <p className="text-gray-400">Versículos que tocan tu corazón</p>
              </div>
              <button
                onClick={() => setVistaActual('inicio')}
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
                  <div key={index} className="backdrop-blur-md bg-white/5 rounded-2xl shadow-xl p-6 border border-green-500/20 hover:border-green-500/40 transition-all transform hover:scale-[1.02]">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-3">
                          <Bookmark className="w-5 h-5 text-blue-400" />
                          <h3 className="text-xl font-semibold bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
                            {formatearReferencia(fav.clave)}
                          </h3>
                        </div>
                        <p className="text-gray-300 leading-relaxed text-lg">{fav.texto}</p>
                      </div>
                      <button
                        onClick={() => toggleFavorito(fav.clave, fav.texto)}
                        className="ml-4 p-3 hover:bg-red-500/20 rounded-full transition-all"
                      >
                        <Heart className="w-6 h-6 text-red-400 fill-red-400" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <>
            {/* Hero Section con Buscador */}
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
                      value={busqueda}
                      onChange={(e) => buscarPasaje(e.target.value)}
                      className="flex-1 px-4 py-4 bg-transparent border-none focus:outline-none text-white placeholder-gray-500 text-lg"
                    />
                    <Sparkles className="mr-4 text-blue-400 w-6 h-6 animate-pulse" />
                  </div>
                </div>
              </div>
            </div>

            {/* Trending Section */}
            {resultados.length === 0 && (
              <div className="max-w-5xl mx-auto mb-12">
                <div className="flex items-center gap-2 mb-6">
                  <TrendingUp className="w-6 h-6 text-green-400" />
                  <h3 className="text-2xl font-bold text-gray-200">Populares Ahora</h3>
                </div>
                <div className="grid md:grid-cols-3 gap-4">
                  {versesTrending.map((item, idx) => (
                    <div key={idx} className="backdrop-blur-md bg-gradient-to-br from-green-500/10 to-blue-500/10 rounded-xl p-5 border border-green-500/20 hover:border-green-500/40 transition-all transform hover:scale-105 cursor-pointer">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-blue-400 font-semibold">{formatearReferencia(item.ref)}</span>
                        <div className="flex items-center gap-1 text-sm text-gray-400">
                          <Heart className="w-4 h-4 fill-red-400 text-red-400" />
                          <span>{item.likes}</span>
                        </div>
                      </div>
                      <p className="text-gray-300 text-sm">{bibliaData.versiculos[item.ref]}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Resultados de búsqueda */}
            {resultados.length > 0 && (
              <div className="max-w-5xl mx-auto mb-12">
                <h3 className="text-3xl font-bold text-gray-200 mb-6">
                  Resultados ({resultados.length})
                </h3>
                <div className="grid gap-4">
                  {resultados.map((resultado, index) => (
                    <div key={index} className="backdrop-blur-md bg-white/5 rounded-2xl shadow-xl p-6 border border-green-500/20 hover:border-green-500/40 transition-all transform hover:scale-[1.02]">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="text-xl font-semibold text-blue-400 mb-3">
                            {formatearReferencia(resultado.clave)}
                          </h3>
                          <p className="text-gray-300 leading-relaxed text-lg">{resultado.texto}</p>
                        </div>
                        <button
                          onClick={() => toggleFavorito(resultado.clave, resultado.texto)}
                          className="ml-4 p-3 hover:bg-white/10 rounded-full transition-all transform hover:scale-110"
                        >
                          <Heart 
                            className={`w-6 h-6 ${
                              esFavorito(resultado.clave) 
                                ? 'text-red-400 fill-red-400' 
                                : 'text-gray-400'
                            }`}
                          />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Libros de la Biblia */}
            {resultados.length === 0 && (
              <div className="max-w-6xl mx-auto">
                <h3 className="text-3xl font-bold text-gray-200 mb-8">Explora por Libro</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {bibliaData.libros.map((libro) => (
                    <div
                      key={libro.id}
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
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="relative backdrop-blur-md bg-black/30 border-t border-green-500/20 py-8 mt-16">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Sparkles className="w-5 h-5 text-green-400" />
            <p className="text-gray-400">Biblia Virtual 2025</p>
          </div>
          <p className="text-gray-500 text-sm">La Palabra de Dios en la era digital</p>
        </div>
      </footer>
    </div>
  );
}

export default App;