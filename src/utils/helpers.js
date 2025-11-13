export const formatearReferencia = (clave) => {
  const [libro, capitulo, versiculo] = clave.split('-');
  return `${libro} ${capitulo}:${versiculo}`;
};

export const guardarEnStorage = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    return true;
  } catch (error) {
    console.error('Error guardando en storage:', error);
    return false;
  }
};

export const obtenerDeStorage = (key, defaultValue = null) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error('Error obteniendo de storage:', error);
    return defaultValue;
  }
};