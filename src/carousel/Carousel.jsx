import React, { useState, useEffect } from 'react';
import './Carousel.css';

const images = [
    {
        src: '/img/imagess.jpg',
        alt: 'Descripción imagen 1',
        title: 'Lugar 1',
        texto: 'Texto descriptivo para la imagen 1',
        link: '/pagina-1'
    },
    {
        src: '/img/images.jpg',
        alt: 'Descripción imagen 2',
        title: 'Lugar 2',
        texto: 'Texto descriptivo para la imagen 2',
        link: '/pagina-2'
    },
    {
        src: '/img/Autodromo-Balcarce.jpg',
        alt: 'Descripción imagen 3',
        title: 'Lugar 3',
        texto: 'Texto descriptivo para la imagen 3',
        link: '/pagina-3'
    }
];

export default function Carousel() {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex(prev => (prev === images.length - 1 ? 0 : prev + 1));
        }, 4000);
        return () => clearInterval(interval);
    }, []);

    const goToSlide = (index) => {
        setCurrentIndex(index);
    };

    return (
        <div className="carousel">
            {images.map((image, index) => (
                <div
                    key={index}
                    className={`carousel-image ${index === currentIndex ? 'active' : ''}`}
                >
                    <img src={image.src} alt={image.alt} />
                    <div className="carousel-info-box">
                        <h3 className='titleCarousel'>{image.title}</h3>
                        <p className='imgCarousel'>{image.texto}</p>
                        <a href={image.link} className="btn-info">Más información</a>
                    </div>
                </div>
            ))}

            {/* Puntos de navegación */}
            <div className="carousel-dots">
                {images.map((_, index) => (
                    <span
                        key={index}
                        className={`dot ${index === currentIndex ? 'active' : ''}`}
                        onClick={() => goToSlide(index)}
                    ></span>
                ))}
            </div>
        </div>
    );
}

