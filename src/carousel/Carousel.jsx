// Carousel.jsx
import React from 'react';
import './Carousel.css';
import { Link } from 'react-router-dom';

export default function Carousel() {
    return (
        <div className="carousel que-hacer-carousel">
            <div className="carousel-info-box que-hacer-box">
                <h2 className="titleCarousel">Qué Hacer en Balcarce</h2>
                <p className="imgCarousel">
                    Descubrí las actividades más destacadas de la ciudad: atractivos, gastronomía, excursiones, guías turísticos y eventos.
                </p>
                <Link to="/que-hacer">
                    <button className="bg-blue-600 text-white px-4 py-2 rounded mt-4">
                        Ver más
                    </button>
                </Link>
            </div>
        </div>
    );
}