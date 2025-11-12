import React, { useEffect } from "react";
import "./ComoLlegar.css";
import BotonAtras from "../../components/BotonAtras";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-routing-machine";
import "leaflet-routing-machine/dist/leaflet-routing-machine.css";

export default function ComoLlegarBalcarce() {
  useEffect(() => {
    // Coordenadas de Balcarce
    const balcarceCoords = [-37.844, -58.255];

    // Inicializar mapa
    const map = L.map("map", {
      center: balcarceCoords,
      zoom: 10,
      zoomControl: false,
    });

    // Capa base
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '© OpenStreetMap contributors',
    }).addTo(map);

    // Marcador en Balcarce
    L.marker(balcarceCoords)
      .addTo(map)
      .bindPopup("<b>Balcarce</b><br>Destino central.")
      .openPopup();

    // Control de zoom
    L.control.zoom({ position: "topright" }).addTo(map);

    let routingControl = null;

    // Evento: clic en el mapa para crear ruta
    map.on("click", (e) => {
      const startCoords = e.latlng;

      if (routingControl) {
        map.removeControl(routingControl);
      }

      routingControl = L.Routing.control({
        waypoints: [L.latLng(startCoords), L.latLng(balcarceCoords)],
        routeWhileDragging: false,
        lineOptions: {
          styles: [{ color: "#A73888", weight: 5 }],
        },
        createMarker: (i, wp, n) => {
          return L.marker(wp.latLng, {
            draggable: false,
          }).bindPopup(i === 0 ? "Tu ubicación" : "Balcarce");
        },
        addWaypoints: false,
      }).addTo(map);
    });

    return () => {
      map.remove();
    };
  }, []);

  return (
    <div className="como-llegar-page">
      {/* Sección principal */}
      <section className="hero">
        <div className="section-header">
          <BotonAtras ruta="/" />
          <h1 className="section-title">¿Cómo llegar a Balcarce?</h1>
        </div>
        <p className="intro-text">
          Planificá tu viaje a Balcarce desde dónde estés. Encontrá las rutas y distancias desde distintos puntos.
        </p>
      </section>

      {/* Texto aclaratorio + mapa */}
      <section className="map-section">
        <p className="intro-text">
          Hacé clic en el mapa para ver la ruta desde tu ubicación hacia Balcarce.
        </p>
        <div id="map" className="map-container"></div>
      </section>

      {/* Distancias */}
      <div className="distancias-container">
        <h2>Distancias</h2>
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
