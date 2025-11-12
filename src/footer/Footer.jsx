// Footer.jsx
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="tb-footer">
      {/* Izquierda: contacto */}
      <div className="tb-footer-left">
        <a href="https://wa.me/542266346457" target="_blank" rel="noopener noreferrer" className="tb-footer-link">
          <img src="/icons/icon-wppx24.png" alt="WhatsApp" className="tb-footer-icon" />
          WhatsApp
        </a>
        <a href="mailto:turismobalcarce@gmail.com" className="tb-footer-link">
          <img src="/icons/icon-mail24.png" alt="Email" className="tb-footer-icon" />
          turismobalcarce@gmail.com
        </a>
      </div>

      {/* Centro: logo */}
      <div className="tb-footer-center">
        <img src="/img/LogoBalcarce.svg" alt="Logo Balcarce" className="logo-img" />
      </div>

      {/* Derecha: redes sociales */}
      <div className="tb-footer-right">
        <a href="https://instagram.com/turismobalcarce" target="_blank" rel="noopener noreferrer" className="tb-footer-link">
          <img src="/icons/icon-ig24.png" alt="Instagram" className="tb-footer-icon" />
          Instagram
        </a>
        <a href="https://facebook.com/turismobalcarce" target="_blank" rel="noopener noreferrer" className="tb-footer-link">
          <img src="/icons/icon-face24.png" alt="Facebook" className="tb-footer-icon" />
          Facebook
        </a>
      </div>
    </footer>
  );
}
