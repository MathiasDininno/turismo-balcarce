// src/pages/como-llegar/ComoLlegarBalcarce.jsx
import React from "react";
import "./ComoLlegar.css";

export default function ComoLlegarBalcarce() {
  return (
    <div className="como-llegar-page">
      {/* Hero */}
      <div className="hero">
        <img
          src="img/Balcarce.jpg"
          alt="Balcarce"
          className="hero-img"
        />
        <h1 className="hero-title">Accesos y distancias: Planificá tu viaje a Balcarce</h1>
      </div>

      {/* Subtítulo */}
      <div className="intro-text">
        <p>
          Planificá tu viaje a Balcarce desde dónde estés. A continuación, encontrarás
          las rutas y distancias desde diferentes puntos de la región.
        </p>
      </div>

      {/* Mapa */}
      <div className="map-container">
        <iframe
          title="Mapa Balcarce"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3293.123456!2d-58.219123!3d-37.865123!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95871abcdef123%3A0xabcdef123456789!2sBalcarce!5e0!3m2!1ses!2sar!4v1234567890"
          width="100%"
          height="450"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </div>

      {/* Accesos y distancias */}
      <div className="distancias-container">
        <h2>¿Cómo llegar?</h2>
        <ul>
          <li>370 km desde La Plata por Autovía 2 "Juan Manuel Fangio", desvío en Cnel Vidal por RP 55.</li>
          <li>64 km desde Mar del Plata por RN 226.</li>
          <li>104 km desde Tandil RN 226.</li>
          <li>416 km desde Capital Federal por Autovía 2 "Juan Manuel Fangio", desvío en Cnel Vidal por RP 55.</li>
          <li>90 km desde Miramar por RP 77, cruce RP 88, desvío RP 55.</li>
          <li>95 km desde Necochea por RP 55.</li>
          <li>La Laguna de La Brava se encuentra a tan solo 30 km de la ciudad balnearia de Mar del Plata, por RN226.</li>
        </ul>
      </div>
    </div>
  );
}