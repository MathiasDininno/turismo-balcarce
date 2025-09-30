import React, { useState } from "react";
import excursiones from "./ExcursionData"; // Importamos el default export
import "./Excursiones.css";
import { useNavigate } from "react-router-dom";

const Excursiones = () => {
  const [filter, setFilter] = useState("Todos");
  const navigate = useNavigate();

  // 🔹 Generamos las categorías únicas manualmente para que sea más fácil de entender
  const categoriasUnicas = [];
  excursiones.forEach((ex) => {
    if (!categoriasUnicas.includes(ex.categoria)) {
      categoriasUnicas.push(ex.categoria);
    }
  });

  // 🔹 Agregamos "Todos" al inicio
  const categorias = ["Todos", ...categoriasUnicas];

  // 🔹 Filtramos excursiones según el filtro seleccionado
  let filteredExcursiones = [];
  if (filter === "Todos") {
    filteredExcursiones = excursiones;
  } else {
    filteredExcursiones = excursiones.filter(
      (ex) => ex.categoria === filter
    );
  }

  return (
    <div className="excursiones-component">
      <div className="excursiones-component__header">
        <button
          className="excursiones-component__btn-atras"
          onClick={() => navigate("/que-hacer")}
        >
          ← Atrás
        </button>

        <h1 className="excursiones-component__title">Excursiones</h1>
      </div>

      <div className="excursiones-component__filtros">
        {categorias.map((cat, index) => (
          <button
            key={index}
            className={`excursiones-component__filtro-btn ${filter === cat ? "active" : ""
              }`}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="excursiones-component__grid">
        {filteredExcursiones.map((ex, index) => (
          <div key={index} className="excursiones-component__card">
            <h2 className="excursiones-component__nombre">{ex.nombre}</h2>
            {ex.descripcion && (
              <p className="excursiones-component__detalle">{ex.descripcion}</p>
            )}
            {ex.duracion && (
              <p className="excursiones-component__duracion">⏱ {ex.duracion}</p>
            )}
            {ex.contacto && (
              <p className="excursiones-component__contacto">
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

