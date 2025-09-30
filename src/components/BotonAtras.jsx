// BotonAtras.jsx
import { useNavigate } from "react-router-dom";
import "./BotonAtras.css";

export default function BotonAtras() {
  const navigate = useNavigate();

  return (
    <button className="boton-atras" onClick={() => navigate(-1)}>
      ← Atrás
    </button>
  );
}
