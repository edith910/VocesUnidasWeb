import React from 'react';
import Marisol from '../img/Marisol.png';
import Sergio from '../img/Sergio.jpeg';
const ApoyoPsicologico = () => {
  return (
    <div className='todo'>
  <div className="containerP">
        <img src={Marisol} alt="Imagen" className="image" />
        <div className="text-contentP">
          <h2 className='h2P'>Lic. Marisol Resendiz</h2>
          <p className='PII'>En algun momento de tu existencia dejaste de ser tu mismo(a), aprendiste a vivir a travès de los prejuicios, miedos e inseguridades, emitidos de las personas con las que cresiste. Pero lo importante es saber que tienes el poder de modificar ese aprendizaje y en el momento de modificar a tu favor, cambias la percepciòn de ti mismo(a), modificas las creencias que no te funcionan y asi modificas lo que quieres construir en tu presente. Y sera un placer acompañarte en este proceso tan importante.</p>
          
          <div className="phone-numberP">Teléfono: 427 183 5200</div>
          <div className='button-container'>
          <button className="buttonP">Contactar</button>
          <button className="buttonP">Más información</button>
          </div>
        </div>
      </div>
      <div className="containerP">
        <img src={Sergio} alt="Imagen" className="image" />
        <div className="text-contentP">
          <h2 className='h2P'>Psicólogo Sergio Noriega Vivanco</h2>
          <p className='PII'>Soy psicoanalista y psicólogo clínico de formación, especializado en el tratamiento de ideación suicida, ataques de pánico, ansiedad, adicciones, trastornos alimenticios, depresión, entre otros. Obtuve mi licenciatura y maestría en la Universidad Autónoma de Querétaro. He trabajado en instituciones públicas como la Procuraduría General de Justica del Estado de Querétaro, en la Secretaría de Salud del Estado de Querétaro, en la docencia en diferentes Universidades y he colaborado en el Centro Dos de Buenos Aires Argentina. Mi enfoque terapéutico se basa en el psicoanálisis con 20 años de experiencia.</p>
          
          <div className="phone-numberP">Teléfono: 442 324 5261</div>

          <div className='button-container'>
          <button className="buttonP">Contactar</button>
          <button className="buttonP">Más información</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApoyoPsicologico;