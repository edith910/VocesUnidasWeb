import React from 'react';
import imagen from '../img/imgAnonimo.png'
import { Link } from 'react-router-dom';
const Anonima = () => {
  return (
    <div className="containerD_A">
      <img src={imagen} alt="Descripción de la imagen" className="full-width-image" />
      
        <Link to="/DenunciaAnonima">
          <button className="btn-iniciarA">Iniciar Trámite</button>
        </Link>
      
        <Link to = "/politicas">
        <p className="aviso-privacidad">
          Aviso de privacidad.
        </p>
        </Link>
    
      <p className='pBack'>
      ¡La denuncia anónima! es 100% confidencial, no solicitamos datos de personales nimedios de contacto. Realizala sin ningun riesgo.
      </p>
      
      <h3 className='h3A'>Requisitos para realizar el trámite:</h3>
      <div className='lista'>
        <li className='liA'>Trámite 100% digital.</li> 
        <li className='liA'>Este trámite no requiere requisitos.</li>
        <li className='liA'>No solicitamos datos personales ni medios de contacto.</li>
        <li className='liA'>Si necesita ayuda inmediata, marca (55) 5200 9000 o 911.</li>
      </div>
    </div>
  );
};

export default Anonima;