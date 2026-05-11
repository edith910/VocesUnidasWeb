import React from 'react';
import img1 from '../img/911.png';
import img2 from '../img/DLinea.png';
import { Link } from 'react-router-dom';
const VictimaD = () => {
  return (
    <div className="containerV">
      <div className="info">
        <h2 className='h2vv'>Fui víctima de un delito.</h2>
        <h2>Aviso.</h2>

        <div className="aviso">
          <p className='Vp'>Para dar seguimiento a la denuncia, ten en cuenta que somos una institución afiliada al gobierno y tomaremos medidas enérgicas si recibimos alguna denuncia falsa. Si deseas que se ajuste el tono o la formalidad, házmelo saber.</p>
        </div>

        <Link to = "/politicas">
        <p className="aviso-privacidad2">
          Aviso de privacidad.
        </p>
        </Link>

        <div className="checkbox-containerV">
          <input className='V' type="checkbox" id="aviso_privacidad" name="aviso_privacidad" required />
          <label htmlFor="aviso_privacidad">He leído y acepto el aviso de privacidad.</label>
        </div>

        <button type="button" className="btn-iniciarT">Iniciar Trámite</button>
      </div>

      <div className="imagenes">
        <img src={img1} alt="Imagen 1" className="imagen" />
        <img src={img2} alt="Imagen 2" className="imagen" />
      </div>
    </div>
  );
}

export default VictimaD;