import React, { useState } from "react";
import "./Nav.css";

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submenuOpen, setSubmenuOpen] = useState({
    descubrí: false,
    alojamiento: false,
    eventos: false,
  });

  const toggleSubmenu = (name) => {
  setSubmenuOpen((prev) => ({
    descubrí: false,
    alojamiento: false,
    eventos: false,
    [name]: !prev[name] // solo el que se clickeó se abre/cierra
  }));
};


  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="navbar-logo">
        <a href="/">Logo</a>
      </div>

      {/* Menú hamburguesa para mobile */}
      <div
        className={`navbar-hamburger ${menuOpen ? "active" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>

      {/* Menú principal */}
      <ul className={`navbar-menu ${menuOpen ? "open" : ""}`}>
        <li
          className="navbar-item"
          onMouseEnter={() => window.innerWidth > 1005 && setSubmenuOpen({ ...submenuOpen, descubrí: true })}
          onMouseLeave={() => window.innerWidth > 1005 && setSubmenuOpen({ ...submenuOpen, descubrí: false })}
        >
          <button onClick={() => window.innerWidth <= 1005 && toggleSubmenu("descubrí")}>
            Descubrí Balcarce <span className="arrow">▼</span>
          </button>
          <ul className={`submenu ${submenuOpen.descubrí ? "open" : ""}`}>
            <li><a href="/acerca">Acerca de Balcarce</a></li>
            <li><a href="/como-llegar">Cómo llegar</a></li>
            <li><a href="/atractivos">Atractivos</a></li>
          </ul>
        </li>

        <li
          className="navbar-item"
          onMouseEnter={() => window.innerWidth > 1005 && setSubmenuOpen({ ...submenuOpen, alojamiento: true })}
          onMouseLeave={() => window.innerWidth > 1005 && setSubmenuOpen({ ...submenuOpen, alojamiento: false })}
        >
          <button onClick={() => window.innerWidth <= 1005 && toggleSubmenu("alojamiento")}>
            Alojamiento <span className="arrow">▼</span>
          </button>
          <ul className={`submenu ${submenuOpen.alojamiento ? "open" : ""}`}>
            <li><a href="/hoteles">Hoteles</a></li>
            <li><a href="/cabanas">Cabañas</a></li>
            <li><a href="/camping">Camping</a></li>
          </ul>
        </li>

        <li className="navbar-item">
          <a href="/que-hacer">Qué hacer</a>
        </li>

        <li
          className="navbar-item"
          onMouseEnter={() => window.innerWidth > 1005 && setSubmenuOpen({ ...submenuOpen, eventos: true })}
          onMouseLeave={() => window.innerWidth > 1005 && setSubmenuOpen({ ...submenuOpen, eventos: false })}
        >
          <button onClick={() => window.innerWidth <= 1005 && toggleSubmenu("eventos")}>
            Eventos <span className="arrow">▼</span>
          </button>
          <ul className={`submenu ${submenuOpen.eventos ? "open" : ""}`}>
            <li><a href="/guia-turistica">Guía turística</a></li>
            <li><a href="/eventos-nacionales">Eventos nacionales</a></li>
          </ul>
        </li>

        {/* Botones de la derecha */}
        <li className="navbar-item"><a href="/datos-utiles">Datos útiles</a></li>
        <li className="navbar-item"><a href="/contacto">Contacto</a></li>
      </ul>
    </nav>
  );
}
