// src/pages/postre-balcarce/Postres.jsx
import React, { useState } from "react";
import postres from "./postre-data/PostresData"; // Tu array con toda la data
import "./Postres.css";
import BotonAtras from "../../components/BotonAtras"; 

const Postres = () => {
  const [filter, setFilter] = useState("Todos");

  console.log("Postres data:", postres); // Verifica que los datos se estén importando correctamente

  // Filtrar según categoría
  const filteredPostres =
    filter === "Todos"
      ? postres
      : postres.filter((p) => p.categoria === filter);

  return (
    <div className="postres-container">
      {/* Header */}
      <div className="postres-header">
        <BotonAtras ruta="/que-hacer" />
        <h1 className="postres-title">Postres y Regionales</h1>
      </div>

      {/* Filtros */}
      <div className="filtros-container">
        {[
          { label: "Todos", value: "Todos" },
          { label: "Confiterías", value: "Confiterías / Postres / Alfajores" },
          { label: "Panaderías", value: "Panaderías / Pastelerías" },
          { label: "Café / Restó", value: "Café / Restó" },
          { label: "Regionales / Artesanías", value: "Productos Regionales / Artesanías" },
          { label: "Agroecológico", value: "Agroecológico / Orgánico" },
        ].map((filtro, i) => (
          <button
            key={i}
            className={`filtro-btn ${filter === filtro.value ? "active" : ""}`}
            onClick={() => setFilter(filtro.value)}
          >
            {filtro.label}
          </button>
        ))}
      </div>

      {/* Cards */}
      <div className="postres-grid">
        {filteredPostres.map((p, index) => (
          <div key={index} className="postre-card">
            <h2 className="postre-nombre">{p.nombre}</h2>
            {p.direccion && <p className="postre-direccion">{p.direccion}</p>}
            {p.horarios && <p className="postre-horarios">🕒 {p.horarios}</p>}
            {p.contacto && <p className="postre-contacto">{p.contacto}</p>}
            {p.ig && <p className="postre-ig">{p.ig}</p>}
          </div>
        ))}
        {filteredPostres.length === 0 && (
          <p style={{ textAlign: "center", marginTop: "20px" }}>
            No hay resultados para esta categoría.
          </p>
        )}
      </div>
    </div>
  );
};

export default Postres;