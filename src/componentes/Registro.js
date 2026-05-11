import React from 'react';
import { Link } from 'react-router-dom'; // Asegúrate de importar Link desde react-router-dom
import google from '../img/google.png';
import facebook from '../img/facebook.png';
import apple from '../img/apple.png';

const Registro = () => {
  return (
    <div className="containerR">
      <h2>Crear una Cuenta</h2>
      <input type="email" placeholder="Ingresa tu correo" required />

      <button type="button" className="buttonR">Regístrate</button>

      <div className="divider">o</div>

      <button type="button" className="buttonR">
        <img src={google} alt="Google Icon" />
        Regístrate con Google
      </button>

      <button type="button" className="buttonR">
        <img src={facebook} alt="Facebook Icon" />
        Regístrate con Facebook
      </button>

      <button type="button" className="buttonR">
        <img src={apple} alt="Apple Icon" />
        Regístrate con Apple
      </button>

      <p>
        ¿Ya tienes una cuenta? 
        <Link to="/inicio-sesion"><span className="linkR">Inicia sesión</span></Link>
      </p>
    </div>
  );
}

export default Registro;