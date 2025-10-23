import React from "react";
import { useNavigate } from "react-router-dom";
import "./QueHacer.css";
import BotonAtras from "../../components/BotonAtras";


export default function QueHacer() {
  const navigate = useNavigate();

  const secciones = [
    {
      id: 1,
      titulo: "Atractivos",
      descripcion: "Breve intro sobre los atractivos de Balcarce.",
      img: "/fotos-web-2025/atractivos/Anfiteatro/Anfiteatro.jpg",
      link: "/atractivos",
    },
    {
      id: 2,
      titulo: "Dónde comer",
      descripcion: "Restaurantes, parrillas, pizzerías y heladerías.",
      img: "/fotos-web-2025/atractivos/Anfiteatro/Anfiteatro.jpg",
      link: "/donde-comer",
    },
    {
      id: 3,
      titulo: "Guías Turísticos",
      descripcion: "Contactos y tipos de recorridos guiados.",
      img: "/fotos-web-2025/atractivos/Anfiteatro/Anfiteatro.jpg",
      link: "/guias-turisticos",
    },
    {
      id: 4,
      titulo: "Excursiones",
      descripcion: "Trekking, cabalgatas, paravela, actividades al aire libre.",
      img: "/fotos-web-2025/atractivos/Anfiteatro/Anfiteatro.jpg",
      link: "/excursiones",
    },
    {
      id: 5,
      titulo: "Postre Balcarce y Regionales",
      descripcion: "Postres típicos, alfajores y productos regionales.",
      img: "/fotos-web-2025/atractivos/Anfiteatro/Anfiteatro.jpg",
      link: "/postre-balcarce",
    },
    {
      id: 6,
      titulo: "Calendario de eventos",
      descripcion: "Agenda de festivales, ferias y eventos especiales.",
      img: "/fotos-web-2025/atractivos/Anfiteatro/Anfiteatro.jpg",
      link: "/calendario-eventos",
    },
  ];

  return (
    <div className="quehacer-container">
      <div className="quehacer-header">
        <BotonAtras />
        <h1 className="titulo">¿Qué hacer en Balcarce?</h1>
      </div>
      <section className="quehacer-section">
        {secciones.map((item, index) => (
          <div
            className={`quehacer-item ${index % 2 === 1 ? "reverse" : ""}`}
            key={item.id}
          >
            <img src={item.img} alt={item.titulo} />
            <div className="quehacer-text">
              <h2>{item.titulo}</h2>
              <p>{item.descripcion}</p>
              <button
                className="btn-vermas"
                onClick={() => navigate(item.link)}
              >
                Ver más
              </button>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
