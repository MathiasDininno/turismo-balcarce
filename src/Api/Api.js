// src/api/Api.js
let atractivos = [
  { id: "1", nombre: "Plaza de la Cruz", descripcion: "Plaza central de Balcarce" },
  { id: "2", nombre: "Museo Fangio", descripcion: "Museo del automovilismo" }
];

let alojamientos = [];
let gastronomia = [];
let excursiones = [];
let postres = [];

// Atractivos
export const getAtractivos = async () => atractivos;
export const addAtractivo = async (nuevo) => { nuevo.id = Date.now().toString(); atractivos.push(nuevo); };
export const updateAtractivo = async (id, actualizado) => { 
  atractivos = atractivos.map(a => a.id === id ? { ...a, ...actualizado } : a);
};
export const deleteAtractivo = async (id) => { atractivos = atractivos.filter(a => a.id !== id); };

// Alojamientos
export const getAlojamientos = async () => alojamientos;
export const addAlojamiento = async (nuevo) => { nuevo.id = Date.now().toString(); alojamientos.push(nuevo); };
export const updateAlojamiento = async (id, actualizado) => { 
  alojamientos = alojamientos.map(a => a.id === id ? { ...a, ...actualizado } : a);
};
export const deleteAlojamiento = async (id) => { alojamientos = alojamientos.filter(a => a.id !== id); };

// Gastronomía
export const getGastronomia = async () => gastronomia;
export const addGastronomia = async (nuevo) => { nuevo.id = Date.now().toString(); gastronomia.push(nuevo); };
export const updateGastronomia = async (id, actualizado) => { 
  gastronomia = gastronomia.map(a => a.id === id ? { ...a, ...actualizado } : a);
};
export const deleteGastronomia = async (id) => { gastronomia = gastronomia.filter(a => a.id !== id); };

// Excursiones
export const getExcursiones = async () => excursiones;
export const addExcursion = async (nuevo) => { nuevo.id = Date.now().toString(); excursiones.push(nuevo); };
export const updateExcursion = async (id, actualizado) => { 
  excursiones = excursiones.map(a => a.id === id ? { ...a, ...actualizado } : a);
};
export const deleteExcursion = async (id) => { excursiones = excursiones.filter(a => a.id !== id); };

// Postres
export const getPostres = async () => postres;
export const addPostre = async (nuevo) => { nuevo.id = Date.now().toString(); postres.push(nuevo); };
export const updatePostre = async (id, actualizado) => { 
  postres = postres.map(a => a.id === id ? { ...a, ...actualizado } : a);
};
export const deletePostre = async (id) => { postres = postres.filter(a => a.id !== id); };
