import { useState, useEffect } from 'react';
import { obtenerDeStorage, guardarEnStorage } from '../utils/helpers';

export const useAuth = () => {
  const [usuario, setUsuario] = useState(null);

  useEffect(() => {
    const usuarioGuardado = obtenerDeStorage('usuario');
    if (usuarioGuardado) {
      setUsuario(usuarioGuardado);
    }
  }, []);

  const login = (email, password) => {
    if (email && password) {
      const nuevoUsuario = { 
        email, 
        nombre: email.split('@')[0],
        fechaRegistro: new Date().toISOString()
      };
      setUsuario(nuevoUsuario);
      guardarEnStorage('usuario', nuevoUsuario);
      return true;
    }
    return false;
  };

  const logout = () => {
    setUsuario(null);
    localStorage.removeItem('usuario');
  };

  return { usuario, login, logout };
};