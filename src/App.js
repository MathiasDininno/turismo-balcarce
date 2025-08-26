import { Routes, Route } from 'react-router-dom';
import WhatVisit from './what-to-visit/WhatVisit.jsx';
import './App.css';

import ContactUp from './contact-up/ContactUp.jsx';
import Nav from './nav/Nav.jsx';
import Carousel from './carousel/Carousel.jsx';
import Visit from './visit/Visit.jsx';
import Links from './headerlinks/Links.jsx';
import Information from './information/Information.jsx';
import Footer from './footer/Footer.jsx';

import { places } from './places-data/PlacesData.jsx';

function App() {
  return (
    <>
      <ContactUp />
      <Nav />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Carousel />

              {/* Lista de todos los lugares */}
              <Visit data={places} title="Todos los lugares" />

              <Links />
              <Information />
            </>
          }
        />
        <Route path="/whatVisit" element={<WhatVisit />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
