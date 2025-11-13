import { useState, useEffect } from 'react';
import { obtenerDeStorage, guardarEnStorage } from '../utils/helpers';

export const useFavorites = (usuario) => {
  const [favoritos, setFavoritos] = useState([]);

  useEffect(() => {
    if (usuario) {
      const favoritosGuardados = obtenerDeStorage(`favoritos_${usuario.email}`, []);
      setFavoritos(favoritosGuardados);
    } else {
      setFavoritos([]);
    }
  }, [usuario]);

  const agregarFavorito = (clave, texto) => {
    if (!usuario) {
      return { success: false, message: 'Debes iniciar sesión' };
    }

    const nuevoFavorito = { 
      clave, 
      texto, 
      fecha: new Date().toISOString() 
    };
    
    const nuevosFavoritos = [...favoritos, nuevoFavorito];
    setFavoritos(nuevosFavoritos);
    guardarEnStorage(`favoritos_${usuario.email}`, nuevosFavoritos);
    
    return { success: true, message: 'Agregado a favoritos' };
  };

  const eliminarFavorito = (clave) => {
    const nuevosFavoritos = favoritos.filter(f => f.clave !== clave);
    setFavoritos(nuevosFavoritos);
    guardarEnStorage(`favoritos_${usuario.email}`, nuevosFavoritos);
  };

  const esFavorito = (clave) => {
    return favoritos.some(f => f.clave === clave);
  };

  return { favoritos, agregarFavorito, eliminarFavorito, esFavorito };
};