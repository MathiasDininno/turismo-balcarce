import React from "react";
import "./DatosUtiles.css";

function DatosUtiles() {
  return (
    <div className="datos-utiles">

      {/* Sección: Transporte */}
      <section className="transporte">
        <h2>Líneas de buses internos</h2>
        <p>
          Consulta las líneas de buses internos de Balcarce en el siguiente enlace:{" "}
          <a 
            href="https://drive.google.com/drive/folders/1nWphwkQoktijmyxIYKHDCJeXcFcb3tFt" 
            target="_blank" 
            rel="noopener noreferrer"
          >
            Google Drive
          </a>
        </p>
      </section>

      {/* Sección: Datos geoespaciales */}
      <section className="datos-geoespaciales">
        <h2>Datos Geoespaciales del partido (IDE)</h2>
        <p>
          Explora información geoespacial en:{" "}
          <a 
            href="https://visualizador.ideba.gba.gob.ar/balcarce" 
            target="_blank" 
            rel="noopener noreferrer"
          >
            IDE Balcarce
          </a>
        </p>
      </section>

      {/* Sección: Información general con cards */}
      <section className="informacion-general">
        <h2>Información sobre Balcarce</h2>

        <div className="info-cards">

          <div className="card">
            <h3>Ubicación y Acceso</h3>
            <p>Balcarce se ubica al sudeste de la Provincia de Buenos Aires, a 64 Km de Mar del Plata, por la autovía RN 226 "Ruta Jardín Juan Manuel Bordeu".</p>
          </div>

          <div className="card">
            <h3>Economía y Turismo</h3>
            <p>Sus suelos de alta fertilidad favorecen la agricultura y ganadería, y es un importante centro turístico y productor de papa.</p>
          </div>

          <div className="card">
            <h3>Lugares Destacados</h3>
            <p>Laguna La Brava, Parador El Cruce con escultura de Fangio, complejos de cabañas, hosterías y zonas de camping.</p>
          </div>

          <div className="card">
            <h3>Actividades y Aventura</h3>
            <p>Parapente, escalada, rapel, cabalgatas, trekking y deportes náuticos en la laguna.</p>
          </div>

          <div className="card">
            <h3>Automovilismo</h3>
            <p>Museo del Automovilismo J.M. Fangio y Autódromo Juan Manuel Fangio, con competencias y vistas panorámicas.</p>
          </div>

          <div className="card">
            <h3>Sierras y Naturaleza</h3>
            <p>Sierra La Barrosa y La Vigilancia: escalada, boulder y senderismo, eventos deportivos y la Reserva Juan Manuel Fangio con acceso gratuito.</p>
          </div>

          <div className="card">
            <h3>Gastronomía y Tradición</h3>
            <p>Dulces típicos como el Postre Balcarce, alfajores, pasteles criollos y las Fiestas Nacionales del Automovilismo (febrero) y del Postre (julio).</p>
          </div>

        </div>
      </section>

    </div>
  );
}

export default DatosUtiles;
