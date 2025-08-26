import './Nav.css';
export default function Nav() {
  return (
    <nav>
        <div className="logo-header">
            <img src="/logo.png" alt="Logo" />
        </div>

      <ul className="nav-links">
        <li><a href="#inicio">Inicio</a></li>
        <li><a href="#visitar">Qué visitar</a></li>
        <li><a href="#llegar">Antes de llegar</a></li>
        <li><a href="#info">Información útil</a></li>
      </ul>
    </nav>
  );
}