// src/pages/atractivos/Atractivos.jsx
import React, { useState } from "react";
import "./Atractivos.css";
import BotonAtras from "../../components/BotonAtras";
import { atractivosData } from "../../data/atractivosData";

const categorias = [
  "Todos",
  "Imperdibles",
  "Sitios de interés turístico",
  "Histórico Arquitectónico",
  "Pueblos turísticos",
];

export default function Atractivos() {
  const [selectedCat, setSelectedCat] = useState("Todos");
  const [selectedCard, setSelectedCard] = useState(null);

  const filteredData =
    selectedCat === "Todos"
      ? atractivosData
      : atractivosData.filter((item) => item.categoria === selectedCat);

  return (
    <div className="atractivos-container">
      <BotonAtras ruta="/que-hacer" />
      <h1 className="atractivos-title">Atractivos de Balcarce</h1>

      {/* Botones de filtro flotantes */}
      <div className="atractivos-filtros">
        {categorias.map((cat, i) => (
          <button
            key={i}
            className={`filtro-btn ${selectedCat === cat ? "active" : ""}`}
            onClick={() => setSelectedCat(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid de cards */}
      <div className="cards-grid">
        {filteredData.map((item) => (
          <div key={item.id} className="atractivos-card">
            <div className="atractivos-card-img">
              <img src={item.img} alt={item.titulo} />
            </div>
            <h3>{item.titulo}</h3>
            {item.descripcion && <p>{item.descripcion}</p>}
            <button
              className="btn-vermas"
              onClick={() => setSelectedCard(item)}
            >
              Ver más
            </button>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedCard && (
        <div
          className="atractivos-modal-overlay"
          onClick={() => setSelectedCard(null)}
        >
          <div
            className="atractivos-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="atractivos-modal-close"
              onClick={() => setSelectedCard(null)}
            >
              ✖
            </button>
            <img src={selectedCard.img} alt={selectedCard.titulo} />
            <h3>{selectedCard.titulo}</h3>
            <p>{selectedCard.descripcion}</p>
            {selectedCard.ubicacion && <p><b>Ubicación:</b> {selectedCard.ubicacion}</p>}
            {selectedCard.dificultad && <p><b>Dificultad:</b> {selectedCard.dificultad}</p>}
            {selectedCard.accesibilidad && <p><b>Accesibilidad:</b> {selectedCard.accesibilidad}</p>}
          </div>
        </div>
      )}
    </div>
  );
}
