import "./Calendario.css";
import BotonAtras from "../../components/BotonAtras";

export default function CalendarioEventos() {
    return (
        <div className="calendar-container">
            <div className="calendar-header">
                <BotonAtras ruta="/que-hacer" />
                <h2 className="calendar-title">Eventos</h2>
            </div>

            <div className="calendar-content">
                <a
                    href="https://www.ejemplo.com/eventos"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="calendar-link"
                >
                    📅 Ver calendario de eventos
                </a>
            </div>


        </div>
    )
}

