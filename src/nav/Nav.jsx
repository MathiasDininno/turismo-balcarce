import React, { useState } from "react";
import "./Nav.css";
import { Link, NavLink } from "react-router-dom";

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
      [name]: !prev[name],
    }));
  };

  // ✅ Cierra el menú al navegar
  const handleLinkClick = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <a href="/" onClick={handleLinkClick}>
          <img src="/img/LogoBalcarce.svg" alt="Logo Balcarce" className="logo-img" />
        </a>
      </div>

      <div
        className={`navbar-hamburger ${menuOpen ? "active" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>

      <ul className={`navbar-menu ${menuOpen ? "open" : ""}`}>
        <li
          className="navbar-item"
          onMouseEnter={() =>
            window.innerWidth > 1005 &&
            setSubmenuOpen({ ...submenuOpen, descubrí: true })
          }
          onMouseLeave={() =>
            window.innerWidth > 1005 &&
            setSubmenuOpen({ ...submenuOpen, descubrí: false })
          }
        >
          <button
            onClick={() =>
              window.innerWidth <= 1005 && toggleSubmenu("descubrí")
            }
          >
            Descubrí Balcarce <span className="arrow">▼</span>
          </button>
          <ul className={`submenu ${submenuOpen.descubrí ? "open" : ""}`}>
            <li>
              <NavLink to="/acerca-balcarce" onClick={handleLinkClick}>
                Acerca de Balcarce
              </NavLink>
            </li>
            <li>
              <NavLink to="/como-llegar" onClick={handleLinkClick}>
                Cómo llegar
              </NavLink>
            </li>
            <li>
              <NavLink to="/atractivos" onClick={handleLinkClick}>
                Atractivos
              </NavLink>
            </li>
          </ul>
        </li>

        <li
          className="navbar-item"
          onMouseEnter={() =>
            window.innerWidth > 1005 &&
            setSubmenuOpen({ ...submenuOpen, alojamiento: true })
          }
          onMouseLeave={() =>
            window.innerWidth > 1005 &&
            setSubmenuOpen({ ...submenuOpen, alojamiento: false })
          }
        >
          <button
            onClick={() =>
              window.innerWidth <= 1005 && toggleSubmenu("alojamiento")
            }
          >
            Alojamiento <span className="arrow">▼</span>
          </button>
          <ul className={`submenu ${submenuOpen.alojamiento ? "open" : ""}`}>
            <li><a href="/alojamiento/hoteles" onClick={handleLinkClick}>Hoteles</a></li>
            <li><a href="/alojamiento/cabanas" onClick={handleLinkClick}>Cabañas</a></li>
            <li><a href="/alojamiento/camping" onClick={handleLinkClick}>Camping</a></li>
            <li><a href="/alojamiento/estancias" onClick={handleLinkClick}>Estancias y Casas de campo</a></li>
            <li><a href="/alojamiento/casas-dptos" onClick={handleLinkClick}>Casas y dptos</a></li>
            <li><a href="/alojamiento/aparts" onClick={handleLinkClick}>Aparts</a></li>
            <li><a href="/alojamiento/laguna" onClick={handleLinkClick}>Alojamiento en laguna</a></li>
            <li><a href="/alojamiento/otros" onClick={handleLinkClick}>Otros</a></li>
          </ul>
        </li>

        <li className="navbar-item">
          <a href="/que-hacer" onClick={handleLinkClick}>Qué hacer</a>
        </li>

        <li
          className="navbar-item"
          onMouseEnter={() =>
            window.innerWidth > 1005 &&
            setSubmenuOpen({ ...submenuOpen, eventos: true })
          }
          onMouseLeave={() =>
            window.innerWidth > 1005 &&
            setSubmenuOpen({ ...submenuOpen, eventos: false })
          }
        >
          <button
            onClick={() =>
              window.innerWidth <= 1005 && toggleSubmenu("eventos")
            }
          >
            Eventos <span className="arrow">▼</span>
          </button>
          <ul className={`submenu ${submenuOpen.eventos ? "open" : ""}`}>
            <li><Link to="/guias-turisticos" onClick={handleLinkClick}>Guía turística</Link></li>
            {/* <li><Link to="/eventos-nacionales" onClick={handleLinkClick}>Eventos nacionales</Link></li> */}
          </ul>
        </li>

        <li className="navbar-item"><a href="/datos-utiles" onClick={handleLinkClick}>Datos útiles</a></li>
      </ul>
    </nav>
  );
}
