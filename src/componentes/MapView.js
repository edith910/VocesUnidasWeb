import React from 'react';
import Map from '../img/map.png';
const MapView = () => {
  return (
    <div className="containerMap">
      <h2 className='map'>Ubicaciones</h2>
      <p className='pmap'>Aquí podrás encontrar la delegación o fiscalía a tu dirección.</p>
      
      <img src={Map} alt="Imagen de ubicaciones" className="ubicacion-img" /> {/* Reemplaza 'tu-imagen.jpg' con la ruta de tu imagen */}

      <div className="info-containerMap">
        <div className="fiscaliasMap">
          <h4 className='h4mp'>Fiscalías</h4>
          <p className='mpp'>Lun - Sab 9am a 5pm</p>
        </div>

        <div className="delegaciones">
          <h4 className='h4mp'>Delegaciones</h4>
          <p className='mpp'>De 8 am a 3 pm</p>
        </div>

        <div className="instituciones">
          <h4 className='h4mp'>Instituciones de apoyo</h4>
          <p className='mpp'>Lun - Sab 9am a 5pm</p>
        </div>
      </div>
    </div>
  );
}

export default MapView;