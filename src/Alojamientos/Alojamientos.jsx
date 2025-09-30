// Alojamientos.jsx
import React, { useState } from "react";
import { NavLink, useParams } from "react-router-dom";
import { alojamientos } from "./AlojamientoData";
import "./Alojamientos.css";

const categorias = [
  "Hoteles",
  "Cabañas",
  "Camping",
  "Estancias y Casas de campo",
  "Casas y Dptos",
  "Aparts",
  "Laguna",
  "Otros",
];

export default function Alojamientos() {
  const { categoria } = useParams();
  const [selected, setSelected] = useState(null);

  // Normalizamos la categoría seleccionada
  const nombreCategoria = categoria
    ? categoria.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())
    : null;

  const filtrados = nombreCategoria
    ? alojamientos.filter(
        (a) => a.categoria.toLowerCase() === nombreCategoria.toLowerCase()
      )
    : [];

  return (
    <div className="alojamientos-layout">
      {/* Sidebar con filtros */}
      <aside className="sidebar">
        <h2>Categorías</h2>
        <ul>
          {categorias.map((cat) => (
            <li key={cat}>
              <NavLink
                to={`/alojamiento/${cat.toLowerCase().replace(/\s+/g, "-")}`}
                className={({ isActive }) =>
                  isActive ? "sidebar-link active" : "sidebar-link"
                }
              >
                {cat}
              </NavLink>
            </li>
          ))}
        </ul>
      </aside>

      {/* Contenido dinámico */}
      <main className="alojamientos-content">
        {nombreCategoria ? (
          <>
            <h1>{nombreCategoria}</h1>
            <div className="cards-grid">
              {filtrados.map((item) => (
                <div
                  key={item.id}
                  className="card"
                  onClick={() => setSelected(item)}
                >
                  <div className="card-img-container">
                    <img src={item.img} alt={item.nombre} className="card-img" />
                    <h3 className="card-title">{item.nombre}</h3>
                  </div>
                  {item.descripcion && <p className="card-desc">{item.descripcion}</p>}
                </div>
              ))}
            </div>
          </>
        ) : (
          <h2>Seleccione una categoría</h2>
        )}

        {/* MODAL */}
        {selected && (
          <div className="modal-overlay" onClick={() => setSelected(null)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <button className="modal-close" onClick={() => setSelected(null)}>
                ✖
              </button>
              <img src={selected.img} alt={selected.nombre} className="modal-img" />
              <h3>{selected.nombre}</h3>
              {selected.descripcion && <p>{selected.descripcion}</p>}
              {selected.telefono && <p>Tel: {selected.telefono}</p>}
              {selected.wsp && <p>WSP: {selected.wsp}</p>}
              {selected.email && <p>Email: {selected.email}</p>}
              {selected.fb && <p>FB: {selected.fb}</p>}
              {selected.ig && <p>IG: {selected.ig}</p>}
              {selected.obs && <p>{selected.obs}</p>}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
