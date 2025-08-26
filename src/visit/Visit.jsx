import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Visit.css';
import { places } from '../places-data/PlacesData';

export default function Visit() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const containerRef = useRef(null);
  const intervalRef = useRef(null);
  const navigate = useNavigate();

  const handleClick = () => navigate('/whatVisit');

  const visibleCards = () => (window.innerWidth < 768 ? 1 : 3);

  const scrollToIndex = useCallback((index) => {
    const container = containerRef.current;
    if (!container) return;
    const cardWidth = container.offsetWidth / visibleCards();
    container.scrollTo({
      left: index * cardWidth,
      behavior: 'smooth',
    });
    setCurrentIndex(index);
  }, []);

  // 👉 Filtramos solo los destacados
  const destacados = places.filter((place) => place.featured);

  useEffect(() => {
    const total = destacados.length;
    const cardsVisible = visibleCards();

    intervalRef.current = setInterval(() => {
      setCurrentIndex((prev) => {
        const nextIndex = (prev + 1) % (total - cardsVisible + 1);
        scrollToIndex(nextIndex);
        return nextIndex;
      });
    }, 4000);

    return () => clearInterval(intervalRef.current);
  }, [scrollToIndex, destacados.length]);

  useEffect(() => {
    const handleResize = () => scrollToIndex(0);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [scrollToIndex]);

  return (
    <div className="places-wrapper">
      <div className="places-header">
        <h2>Qué visitar</h2>
        <button onClick={handleClick} className="todoVisitar">
          Ver todo
        </button>

      </div>

      <div className="places-container" ref={containerRef}>
        {destacados.map((place) => (
          <div className="place-card" key={place.id}>
            <Link to={place.link}>
              <img src={place.image} alt={place.title} />
              <h3>{place.title}</h3>
            </Link>
          </div>
        ))}
      </div>

      <div className="dots">
        {destacados.slice(0, destacados.length - visibleCards() + 1).map((_, index) => (
          <span
            key={index}
            className={`dot ${index === currentIndex ? 'active' : ''}`}
            onClick={() => scrollToIndex(index)}
          />
        ))}
      </div>
    </div>
  );
}