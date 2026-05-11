import React, { useState } from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import './App.css';
import logo from './img/logo.png'; 
import Inicio from './img/inicio.png';
import Denuncias from './componentes/Denuncias';
import AsesoriaLegal from './componentes/AsesoriaLegal';
import ApoyoPsicologico from './componentes/ApoyoPsicologico';
import InstitucionesApoyo from './componentes/InstitucionesApoyo';
import InicioSesion from './componentes/InicioSesion';
import Registro from './componentes/Registro';
import Anonima from './componentes/Anonima';
import DenunciaAnonima from './componentes/DenunciaAnonima';
import VictimaD from './componentes/VictimaD';
import Politicas from './componentes/politicas';
import MapView from './componentes/MapView';

function App() {
    const [isImageVisible, setIsImageVisible] = useState(true); // Estado para controlar la visibilidad de la imagen

    const handleImageClick = () => {
        setIsImageVisible(false); // Cambiar el estado para ocultar la imagen
    };

    return (
        <Router>
            <div className="app-container">
                {/* Header con el menú */}
                <header>
                    <nav className="menu desplegable">
                        <img src={logo} className="logo" alt="Logo" />
                        <ul>
                            <li><Link to='/denuncias' onClick={handleImageClick}>Denuncias</Link></li>
                            <li><Link to='/asesoria-legal' onClick={handleImageClick}>Asesoría Legal</Link></li>
                            <li><Link to='/apoyo-psicologico' onClick={handleImageClick}>Apoyo Psicológico</Link></li>
                            <li><Link to='/instituciones-apoyo' onClick={handleImageClick}>Instituciones de Apoyo</Link></li>
                            <li><Link to='/inicio-sesion' onClick={handleImageClick}>Inicio Sesión</Link></li>
                            <li><Link to='/registro' onClick={handleImageClick}>Registro</Link></li>
                        </ul>  
                    </nav>
                </header>

               
                {isImageVisible && (
                    <div className="image-containerIn">
                        <img src={Inicio} alt="Imagen Descriptiva" className="ubicacion-imgIn" /> 
                    </div>
                )}

                <main className="main-content">
                    <Routes>
                        <Route path="/asesoria-legal" element={<AsesoriaLegal />} />
                        <Route path="/denuncias" element={<Denuncias />} />
                        <Route path="/instituciones-apoyo" element={<InstitucionesApoyo />} />
                        <Route path="/inicio-sesion" element={<InicioSesion />} />
                        <Route path="/registro" element={<Registro />} />
                        <Route path="/apoyo-psicologico" element={<ApoyoPsicologico />} />
                        <Route path="/anonima" element={<Anonima />}/>
                        <Route path="/DenunciaAnonima" element={<DenunciaAnonima />} />
                        <Route path="/VictimaD" element={<VictimaD />} />
                        <Route path="/politicas" element={<Politicas />} />
                        <Route path="/MapView" element={<MapView />} />
                    </Routes>
                </main>
                
                {/* Footer */}
                <footer className="footer">
                    <div className="footer-left">
                        <p>© 2024 Voces Unidas</p>
                    </div>
                    <div className="footer-right">
                        {/* Iconos de redes sociales */}
                    </div>
                </footer>
            </div>
        </Router>
    );
}

export default App;