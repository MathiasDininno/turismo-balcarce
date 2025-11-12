import React, { useState } from "react";
import excursiones from "./ExcursionData"; // Importamos los datos
import "./Excursiones.css";
import { useNavigate } from "react-router-dom";

const Excursiones = () => {
  const [filter, setFilter] = useState("Todos");
  const navigate = useNavigate();

  // 🔹 Generamos las categorías únicas
  const categoriasUnicas = [];
  excursiones.forEach((ex) => {
    if (!categoriasUnicas.includes(ex.categoria)) {
      categoriasUnicas.push(ex.categoria);
    }
  });

  // 🔹 Agregamos "Todos" al inicio
  const categorias = ["Todos", ...categoriasUnicas];

  // 🔹 Filtramos excursiones según el filtro seleccionado
  const filteredExcursiones =
    filter === "Todos"
      ? excursiones
      : excursiones.filter((ex) => ex.categoria === filter);

  return (
    <div className="excursiones-container">
      {/* HEADER */}
      <div className="excursiones-header">
        <button
          className="excursiones-btn-atras"
          onClick={() => navigate("/que-hacer")}
        >
          ← Atrás
        </button>
        <h1 className="excursiones-title">Excursiones</h1>
      </div>

      {/* FILTROS */}
      <div className="excursiones-filtros">
        {categorias.map((cat, index) => (
          <button
            key={index}
            className={`excursiones-filtro-btn ${
              filter === cat ? "active" : ""
            }`}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* GRID DE TARJETAS */}
      <div className="excursiones-grid">
        {filteredExcursiones.map((ex, index) => (
          <div key={index} className="excursiones-card">
            <h2 className="excursiones-card-title">{ex.nombre}</h2>
            {ex.descripcion && (
              <p className="excursiones-card-text">{ex.descripcion}</p>
            )}
            {ex.duracion && (
              <p className="excursiones-card-text">⏱ {ex.duracion}</p>
            )}
            {ex.contacto && (
              <p className="excursiones-card-text">
                <strong>Tel / Cel:</strong> {ex.contacto}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Excursiones;
