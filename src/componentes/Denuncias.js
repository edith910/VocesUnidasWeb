import React from 'react';
import { Link } from 'react-router-dom';
import anonimo from '../img/anonimo.png';
import victima from '../img/vic.png';
import fiscalia from '../img/fiscalia.png';

const Denuncias = () => {
  return (
    <div className="directorioD">
      {/* Primer cuadro */}
      <div className="denuncias-cuadro">
        <h3>Denuncia Anónima</h3>
        <img 
          src={anonimo} 
          alt="Denuncia Anónima" 
          className="imagen" 
        />
        <Link to="/anonima"> {/* Cambiado aquí */}
          <button className="boton">Ver Más</button>
        </Link>
      </div>

      {/* Segundo cuadro */}
      <div className="denuncias-cuadro">
        <h3>¿Fuiste Víctima de un delito?</h3>
        <img 
          src={victima} 
          alt="Víctima de un delito" 
          className="imagen" 
        />
        <Link to="/VictimaD"> {/* Cambiado aquí */}
          <button className="boton">Ver Más</button>
        </Link>
      </div>

      {/* Tercer cuadro */}
      <div className="denuncias-cuadro">
        <h3>Fiscalías Cercanas</h3>
        <img 
          src={fiscalia} 
          alt="Fiscalías Cercanas" 
          className="imagen" 
        />
        <Link to="/MapView"> {/* Cambiado aquí */}
          <button className="boton">Ver Más</button>
        </Link>
      </div>
    </div>
  );
};

export default Denuncias;