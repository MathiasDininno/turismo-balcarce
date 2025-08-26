import { Link } from 'react-router-dom';
import './WhatVisit.css';
import { places } from '../places-data/PlacesData';

export default function WhatVisit() {
  return (
    <div className="what-visit-page">
      <h1>Qué visitar</h1>

      <div className="places-grid">
        {places.map((place) => (
          <div className="place-card" key={place.id}>
            <Link to={place.link}>
              <img src={place.image} alt={place.title} />
              <h3>{place.title}</h3>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
