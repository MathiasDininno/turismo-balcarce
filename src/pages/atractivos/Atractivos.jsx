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
      <div className="section-header">
        <BotonAtras ruta="/Que-hacer" />
        <h1 className="section-title">Atractivos de Balcarce</h1>
      </div>
      {/* Si querés un texto introductorio */}
      <p className="intro-text">
        Descubrí los principales atractivos de Balcarce y planificá tu visita.
      </p>
      {/* Filtros */}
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

      <div className="atractivos-cards-cross">
        {filteredData.map((item, index) => {
          // ruta raw del dato
          const raw = item.img || "";

          // Resolved: añade process.env.PUBLIC_URL por si la app está desplegada en un subpath
          const resolvedSrc =
            (process.env.PUBLIC_URL ? process.env.PUBLIC_URL.replace(/\/$/, "") : "") +
            (raw.startsWith("/") ? raw : "/" + raw);

          console.log("DEBUG img:", { id: item.id, raw, resolvedSrc });

          return (
            <div key={item.id} className={`atractivos-card-cross ${index % 2 === 0 ? "img-left" : "img-right"}`}>
              <div className="atractivos-card-img-cross">
                <img
                  src={resolvedSrc}
                  alt={item.titulo || item.nombre}
                  onError={(e) => {
                    console.error("IMG LOAD ERROR:", resolvedSrc);
                    // evita loop si falla la imagen placeholder
                    e.currentTarget.onerror = null;
                    // fallback visible (pon una imagen en public/img/placeholder.jpg)
                    e.currentTarget.src = (process.env.PUBLIC_URL || "") + "/img/placeholder.jpg";
                  }}
                />
              </div>

              <div className="atractivos-card-info-cross">
                <h3>{item.titulo || item.nombre}</h3>
                {item.descripcion && <p>{item.descripcion}</p>}
                <button className="atractivos-btn-vermas-cross" onClick={() => setSelectedCard(item)}>Ver más</button>
              </div>
            </div>
          );
        })}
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
            <img src={selectedCard.img} alt={selectedCard.titulo || selectedCard.nombre} />
            <h3>{selectedCard.titulo || selectedCard.nombre}</h3>
            {selectedCard.descripcion && <p>{selectedCard.descripcion}</p>}
            {selectedCard.ubicacion && <p><b>Ubicación:</b> {selectedCard.ubicacion}</p>}
            {selectedCard.dificultad && <p><b>Dificultad:</b> {selectedCard.dificultad}</p>}
            {selectedCard.accesibilidad && <p><b>Accesibilidad:</b> {selectedCard.accesibilidad}</p>}
          </div>
        </div>
      )}
    </div>
  );
}
