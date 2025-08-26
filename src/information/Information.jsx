import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import './Information.css';


const sections = [
  {
    id: 1,
    image: '/img/images.jpg',
    title: 'Cómo llegar a la ciudad',
    link: '/info/llegar',
  },
  {
    id: 2,
    image: '/img/images.jpg',
    title: 'Atención al turista',
    link: '/info/atencion',
  },
  {
    id: 3,
    image: '/img/images.jpg',
    title: 'Cómo moverse',
    link: '/info/movilidad',
  },
  {
    id: 4,
    image: '/img/images.jpg',
    title: 'Informacion futura',
    link: '/info/atencion',
  },
  {
    id: 5,
    image: '/img/images.jpg',
    title: 'Informacion futura',
    link: '/info/atencion',
  }
];

export default function Information() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const containerRef = useRef(null);
  const intervalRef = useRef(null);
  const navigate = useNavigate();
  const handleClick = () => navigate('/');

  const visibleCards = () => {
    const width = window.innerWidth;
    return width < 768 ? 1 : 3;
  };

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

  useEffect(() => {
    const total = sections.length;
    const cardsVisible = visibleCards();

    const startAutoSlide = () => {
      intervalRef.current = setInterval(() => {
        setCurrentIndex((prev) => {
          const nextIndex = (prev + 1) % (total - cardsVisible + 1);
          scrollToIndex(nextIndex);
          return nextIndex;
        });
      }, 4000);
    };

    startAutoSlide();

    return () => clearInterval(intervalRef.current);
  }, [scrollToIndex]);

  useEffect(() => {
    const handleResize = () => {
      scrollToIndex(0);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [scrollToIndex]);

  return (
    <div className="info-wrapper">
      <div className="info-header">
        <h2>Información que necesitas</h2>
        <a href="/info/ver-mas" className="see-more">Ver más</a>
        <button onClick={handleClick}>Ver mas</button>
      </div>

      <div className="info-container" ref={containerRef}>
        {sections.map((section) => (
          <div className="info-card" key={section.id}>
            <a href={section.link}>
              <img src={section.image} alt={section.title} />
              <h3>{section.title}</h3>
            </a>
          </div>
        ))}
      </div>

      <div className="dots">
        {sections.slice(0, sections.length - visibleCards() + 1).map((_, index) => (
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
