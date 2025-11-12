import { Routes, Route } from "react-router-dom";
import "./App.css";

import Nav from "./nav/Nav.jsx";
import Carousel from "./carousel/Carousel.jsx";
import Visit from "./visit/Visit.jsx";
import Information from "./information/Information.jsx";
import Footer from "./footer/Footer.jsx";

import { places } from "./places-data/PlacesData.jsx";

// Páginas
import AcercaBalcarce from "./pages/acerca-balcarce/AcercaBalcarce.jsx";
import ComoLlegar from "./pages/como-llegar/ComoLlegar.jsx";
import Atractivos from "./pages/atractivos/Atractivos.jsx";
import DondeComer from "./pages/donde-comer/DondeComer.jsx";
import GuiasTuristicos from "./pages/guias-turisticos/GuiasTuristicos.jsx";
import Excursiones from "./pages/excursiones/Excursiones.jsx";
import Postres from "./pages/postre-balcarce/Postres.jsx";

import Alojamientos from "./Alojamientos/Alojamientos.jsx";
import QueHacer from "./pages/que-hacer/QueHacer.jsx";
import Gastronomia from "./pages/gastronomia/Gastronomia.jsx";
import CalendarioEventos from "./pages/calendario/Calendario.jsx";

// PagesTwo
import Dashboard from "./pages-two/Dashboard/Dashboard.jsx";
import Login from "./pages-two/Login/Login.jsx";
import Register from "./pages-two/Register/Register.jsx";
import PrivateRoute from "./pages-two/private/PrivateRoute.jsx";

// Datps útiles
import DatosUtiles from "./datos-utiles/DatosUtiles.jsx";

function App() {
  return (
    <div className="app-container">
      <Nav />

      {/* Botón flotante de WhatsApp */}
      <a
        href="https://wa.me/+5492266495837?text=Hola%20vi%20la%20p%C3%A1gina%20de%20Turismo%20Balcarce%20y%20quiero%20m%C3%A1s%20informaci%C3%B3n%20sobre%20los%20atractivos%20y%20excursiones."
        className="whatsapp-float"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Enviar WhatsApp"
      >
        <img src="/icons/icon-wppx24.png" alt="WhatsApp" className="whatsapp-icon" />
      </a>

      <main className="content">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Carousel />
                <Visit data={places} title="Todos los lugares" />
                <Information />
              </>
            }
          />
          <Route path="/acerca-balcarce" element={<AcercaBalcarce />} />
          <Route path="/como-llegar" element={<ComoLlegar />} />

          {/* ✅ QueHacer y sus secciones */}
          <Route path="/que-hacer" element={<QueHacer />} />
          <Route path="/atractivos" element={<Atractivos />} />
          <Route path="/donde-comer" element={<DondeComer />} />
          <Route path="/guias-turisticos" element={<GuiasTuristicos />} />
          <Route path="/excursiones" element={<Excursiones />} />
          <Route path="/postre-balcarce" element={<Postres />} />
          <Route path="/calendario-eventos" element={<CalendarioEventos />} />

          {/* Otros */}
          <Route path="/gastronomia" element={<Gastronomia />} />
          <Route path="/alojamiento" element={<Alojamientos />}>
            <Route path=":categoria" element={<Alojamientos />} />
          </Route>


          {/* Datos Utiles */}
          <Route path="/datos-utiles" element={<DatosUtiles />} />

          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/dashboard"
            element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            }
          />


        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
