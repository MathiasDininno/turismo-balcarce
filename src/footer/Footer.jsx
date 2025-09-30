// Footer.jsx
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="tb-footer">
      {/* Izquierda: contacto */}
      <div className="tb-footer-left">
        <a href="https://wa.me/542266346457" target="_blank" rel="noopener noreferrer" className="tb-footer-link">
          <img src="/icons/whatsapp.png" alt="WhatsApp" className="tb-footer-icon" />
          WhatsApp
        </a>
        <a href="mailto:turismobalcarce@gmail.com" className="tb-footer-link">
          <img src="/icons/email.png" alt="Email" className="tb-footer-icon" />
          turismobalcarce@gmail.com
        </a>
      </div>

      {/* Centro: logo */}
      <div className="tb-footer-center">
        <img src="/logo.png" alt="Turismo Balcarce" className="tb-footer-logo" />
      </div>

      {/* Derecha: redes sociales */}
      <div className="tb-footer-right">
        <a href="https://instagram.com/turismobalcarce" target="_blank" rel="noopener noreferrer" className="tb-footer-link">
          <img src="/icons/instagram.png" alt="Instagram" className="tb-footer-icon" />
          Instagram
        </a>
        <a href="https://facebook.com/turismobalcarce" target="_blank" rel="noopener noreferrer" className="tb-footer-link">
          <img src="/icons/facebook.png" alt="Facebook" className="tb-footer-icon" />
          Facebook
        </a>
      </div>
    </footer>
  );
}
