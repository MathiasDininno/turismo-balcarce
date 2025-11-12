import React, { useState, useEffect } from "react";
import "./Carousel.css";

export default function Carousel() {
  const images = [
    "/fotos-web-2025/Carrusel/sierra.jpg",
    "/fotos-web-2025/Carrusel/Viñedos.jpg",
    "/fotos-web-2025/Carrusel/sierra.jpg"
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000); // cambia cada 4 segundos
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="carousel-container">
      {images.map((src, index) => (
        <div
          key={index}
          className={`carousel-slide ${index === current ? "active" : ""}`}
          style={{ backgroundImage: `url(${src})` }}
        />
      ))}

      <div className="carousel-text-box">
        <h2>Vení a disfrutar de nuestra ciudad</h2>
      </div>
    </div>
  );
}
