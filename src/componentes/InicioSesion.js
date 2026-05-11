import React from 'react';
import { Link } from 'react-router-dom'; // Asegúrate de importar Link desde react-router-dom
import google from '../img/google.png';

const InicioSesion = () => {
  return (
    <div className="container">
      <h2>Accede</h2>
      <p>Bienvenido, por favor introduzca sus datos:</p>
      
      <form>
        <label htmlFor="email">Correo:</label><br />
        <input type="email" id="email" name="email" required /><br /><br />

        <label htmlFor="password">Contraseña:</label><br />
        <input type="password" id="password" name="password" required /><br /><br />

        <div style={{ display: 'flex', alignItems: 'center' }}>
          <input type="checkbox" id="remember" name="remember" />
          <label htmlFor="remember" style={{ marginLeft: '5px' }}>Recordar por 30 días</label>
        </div>

        <Link to="#" className="link">Olvidé mi contraseña</Link><br /><br />

        <button type="submit" className="button">Iniciar Sesión</button><br /><br />

        <button type="button" className="button google-button">
          <img 
            src={google}
            alt="Google Icon" 
            style={{ width: '20px', verticalAlign: 'middle', marginRight: '8px' }}
          /> 
          Iniciar Sesión con Google
        </button>
      </form>

      <p>
        ¿No tienes una cuenta? 
        <Link to="/registro"><span className="link">Únete</span></Link>
      </p>
    </div>
  );
};

export default InicioSesion;