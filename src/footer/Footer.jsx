import React from 'react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-section left">
        <span>Dirección: Av. San Martín 123, Balcarce</span>
      </div>

      <div className="footer-section center">
        <span>Tel: +54 2266 55-1234</span>
      </div>

      <div className="footer-section right">
        <span>Contacto: turismo@balcarce.gob.ar</span>
      </div>
    </footer>
  );
}