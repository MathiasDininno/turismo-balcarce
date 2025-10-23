// AlojamientosCards.jsx
import { useState } from "react";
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

export default function AlojamientosCards() {
  const { categoria } = useParams();
  const [selected, setSelected] = useState(null);

  const nombreCategoria = categoria
    ? categoria.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())
    : null;

  const filtrados = nombreCategoria
    ? alojamientos.filter(
        (a) => a.categoria.toLowerCase() === nombreCategoria.toLowerCase()
      )
    : [];

  return (
    <div className="ac-layout">
      {/* Sidebar */}
      <aside className="ac-sidebar">
        <h2>Categorías</h2>
        <ul>
          {categorias.map((cat) => (
            <li key={cat}>
              <NavLink
                to={`/alojamiento/${cat.toLowerCase().replace(/\s+/g, "-")}`}
                className={({ isActive }) =>
                  isActive ? "ac-sidebar-link ac-active" : "ac-sidebar-link"
                }
              >
                {cat}
              </NavLink>
            </li>
          ))}
        </ul>
      </aside>

      {/* Contenido */}
      <main className="ac-content">
        {nombreCategoria ? (
          <>
            <h1 className="ac-category-title">{nombreCategoria}</h1>
            <div className="ac-cards-grid">
              {filtrados.map((item) => (
                <div key={item.id} className="ac-card">
                  <div className="ac-card-img-container">
                    <img src={item.img} alt={item.nombre} className="ac-card-img" />
                  </div>
                  <h3 className="ac-card-title">{item.nombre}</h3>
                  <button
                    className="ac-card-btn"
                    onClick={() => setSelected(item)}
                  >
                    Ver más
                  </button>
                </div>
              ))}
            </div>
          </>
        ) : (
          <h2>Seleccione una categoría</h2>
        )}

        {/* Modal */}
        {selected && (
          <div
            className="ac-modal-overlay"
            onClick={() => setSelected(null)}
          >
            <div
              className="ac-modal-content"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="ac-modal-close"
                onClick={() => setSelected(null)}
              >
                ✖
              </button>
              <img
                src={selected.img}
                alt={selected.nombre}
                className="ac-modal-img"
              />
              <h3 className="ac-modal-title">{selected.nombre}</h3>
              {selected.descripcion && (
                <p className="ac-modal-desc">{selected.descripcion}</p>
              )}
              <div className="ac-modal-contact">
                {selected.telefono && <p>Tel: {selected.telefono}</p>}
                {selected.wsp && <p>WSP: {selected.wsp}</p>}
                {selected.email && <p>Email: {selected.email}</p>}
                {selected.fb && <p>FB: {selected.fb}</p>}
                {selected.ig && <p>IG: {selected.ig}</p>}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
