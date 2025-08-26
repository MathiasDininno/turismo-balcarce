import '../App.css'; // si está en otra carpeta
import './ContactUp.css';

export default function ContactUp() {

  return (
    <nav className="contact-up">
      <ul className="nav-list nav-list-one">
        <li>
          <a href="https://wa.me/542266444444" target="_blank" rel="noopener noreferrer" className="contact-item">
            <img src="/icons/icon-wppx24.png" alt="Tel icon" />
            <span>2266-444444</span>
          </a>
        </li>
        <li>
          <a href="mailto:turismobalcarce@gmail.com" className="contact-item">
            <img src="/icons/icon-mail24.png" alt="Email icon" />
            <span>turismobalcarce@gmail.com</span>
          </a>
        </li>
      </ul>

      <ul className="nav-list nav-list-two">
        <li>
          <a href="https://instagram.com/turismobalcarce" target="_blank" rel="noopener noreferrer" className="contact-item">
            <img src="/icons/icon-ig24.png" alt="Instagram" />
            <span>turismobalcarce</span>
          </a>
        </li>
        <li>
          <a href="https://facebook.com/turismobalcarce" target="_blank" rel="noopener noreferrer" className="contact-item">
            <img src="/icons/icon.png" alt="Facebook" />
            <span>turismobalcarce</span>
          </a>
        </li>
      </ul>
    </nav>

  );
}

