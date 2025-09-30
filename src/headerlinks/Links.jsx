import './Links.css';

export default function Links() {
  return (
    <div className="cards-container">
      <button 
        type="button" 
        className="card" 
        onClick={() => window.location.assign('/seccion-1')}
      >
        <div className="card-content">
          <img src='/icons/direccion.png' alt="Sección 1" />
          <p>Sección 1</p>
        </div>
      </button>

      <button 
        type="button" 
        className="card" 
        onClick={() => window.location.assign('/seccion-2')}
      >
        <div className="card-content">
          <img src='/icons/llave.png' alt="Sección 2" />
          <p>Sección 2</p>
        </div>
      </button>

      <button 
        type="button" 
        className="card" 
        onClick={() => window.location.assign('/seccion-3')}
      >
        <div className="card-content">
          <img src='/icons/comida.png' alt="Sección 3" />
          <p>Sección 3</p>
        </div>
      </button>
    </div>
  );
};
