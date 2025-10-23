// BotonAtras.jsx
import { useNavigate } from "react-router-dom";
import "./BotonAtras.css";

export default function BotonAtras({ ruta }) {
  const navigate = useNavigate();

  const handleClick = () => {
    if (ruta) {
      navigate(ruta, { replace: true }); // fuerza ir directo a la ruta
    } else {
      navigate(-1); // si no hay ruta, va a la página anterior
    }
  };

  return (
    <button className="boton-atras" onClick={handleClick}>
      ← Atrás
    </button>
  );
}
