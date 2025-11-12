import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Visit.css';

export default function Visit() {
  const navigate = useNavigate();

  const buttons = [
    { title: "Dónde Comer", route: "/donde-comer", className: "btn-comer" },
    { title: "Qué Hacer", route: "/que-hacer", className: "btn-hacer" },
    { title: "Cómo Llegar", route: "/como-llegar", className: "btn-llegar" },
    { title: "Alojamiento", route: "/alojamiento", className: "btn-dormir" },
  ];

  return (
    <div className="visit-wrapper">
      <div className="visit-header">
        <h2>Planificá tu viaje</h2>
      </div>

      <div className="visit-buttons">
        {buttons.map((btn) => (
          <button
            key={btn.title}
            className={`visit-btn ${btn.className}`}
            onClick={() => navigate(btn.route)}
          >
            {btn.title}
          </button>
        ))}
      </div>
    </div>
  )};
