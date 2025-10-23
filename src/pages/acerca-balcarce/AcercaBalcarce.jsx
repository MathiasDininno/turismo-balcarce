import React from "react";
import "./AcercaBalcarce.css";
import BotonAtras from "../../components/BotonAtras";

export default function AcercaBalcarce() {
  return (
    <div className="acerca-container">
      {/* Hero */}
      <section className="hero">
        <div className="hero-header">
          <div className="section-header">
            <BotonAtras ruta="/" />
            <h1 className="section-title">Acerca de Balcarce</h1>
          </div>
        </div>
        <div className="hero-text">
          <p>Descubrí la naturaleza, cultura y automovilismo de nuestra ciudad</p>
        </div>
      </section>


      {/* Secciones */}
      <section className="info-section">
        <div className="info-item">
          <img src="/fotos-web-2025/AcercaBalcarce/Naturaleza/Escalada.JPG" alt="Naturaleza y aventura" />
          <div className="info-text">
            <h2>Naturaleza y aventura</h2>
            <p>
              Naturaleza, viñedos, trekking, senderismo, kayak, mountain bike
              para vivir la aventura. Las sierras de Balcarce forman parte del
              sistema de Tandilia...
            </p>
          </div>
        </div>

        <div className="info-item">
          <div className="info-text">
            <h2>Automovilismo</h2>
            <p>
              Balcarce es cuna de Juan Manuel Fangio, quíntuple campeón mundial
              de Fórmula 1, con Museo Fangio y Autódromo que llevan su nombre.
            </p>
          </div>
          <img src="/fotos-web-2025/AcercaBalcarce/Automovilismo/automovilismo.jpg" alt="Automovilismo" />
        </div>

        <div className="info-item">
          <img src="/fotos-web-2025/AcercaBalcarce/Gastronomia/PostreBalcarce.jpg" alt="Gastronomía" />
          <div className="info-text">
            <h2>Gastronomía</h2>
            <p>
              Postre Balcarce, alfajores artesanales, Sándwich del Cruce y la
              papa, cultivo emblemático. Quesos y viñedos destacados completan
              la experiencia.
            </p>
          </div>
        </div>

        <div className="info-item">
          <div className="info-text">
            <h2>Arquitectura: Obras de Salamone</h2>
            <p>
              Obras del arquitecto Francisco Salamone, como Centro Cultural,
              Escuela secundaria, Cementerio Municipal y plazas, con estilo
              innovador y valor histórico-cultural.
            </p>
          </div>
          <img src="/fotos-web-2025/AcercaBalcarce/Arquitectura/matadero.jpg" alt="Arquitectura" />
        </div>

        <div className="info-item">
          <img src="/fotos-web-2025/AcercaBalcarce/PueblosTuristicos/LosPinos.jpg" alt="Pueblos turísticos" />
          <div className="info-text">
            <h2>Pueblos Turísticos de Los Pinos y San Agustín</h2>
            <p>
              Los pueblos rurales conservan tradiciones, gastronomía casera y
              el encanto de la tranquilidad serrana.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}