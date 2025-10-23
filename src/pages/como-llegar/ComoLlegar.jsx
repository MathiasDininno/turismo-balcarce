// src/pages/como-llegar/ComoLlegarBalcarce.jsx
import React from "react";
import "./ComoLlegar.css";
import BotonAtras from "../../components/BotonAtras";
import MapComponent from "../../Map/MapComponent";

export default function ComoLlegarBalcarce() {
  return (
    <div className="como-llegar-page">
      <section className="hero">
        <div className="section-header">
          <BotonAtras ruta="/" />
          <h1 className="section-title">¿Cómo llegar a Balcarce?</h1>
        </div>
        <p className="intro-text">
          Planificá tu viaje a Balcarce desde dónde estés. Encontrá las rutas y distancias desde distintos puntos.
        </p>
      </section>

      {/* Mapa interactivo */}
      <MapComponent />

      <div className="distancias-container">
        <h2>Distancias</h2>
        <ul>
          <li>370 km desde La Plata por Autovía 2...</li>
          <li>64 km desde Mar del Plata por RN 226...</li>
          <li>...</li>
        </ul>
      </div>
    </div>
  );
}

