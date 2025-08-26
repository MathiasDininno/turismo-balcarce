import './Links.css'; // Asegurate de crear este archivo CSS

export default function Links () {
  return (
    <div className="cards-container">
      <button 
        type="button" 
        className="card" 
        onClick={() => window.location.assign('/seccion-1')}
      >
        <img src='/icons/direccion.png' alt="Sección 1" />
      </button>

      <button 
        type="button" 
        className="card" 
        onClick={() => window.location.assign('/seccion-2')}
      >
        <img src='/icons/llave.png' alt="Sección 2" />
      </button>

      <button 
        type="button" 
        className="card" 
        onClick={() => window.location.assign('/seccion-3')}
      >
        <img src='/icons/comida.png' alt="Sección 3" />
      </button>
    </div>
  );
};

