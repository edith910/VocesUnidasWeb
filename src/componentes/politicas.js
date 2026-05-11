import React from 'react';
import { Link } from 'react-router-dom'; // Asegúrate de importar Link si lo estás usando
import Anonima from './Anonima';

const Politicas = () => {
  return (
    <div className='politicas'>
      <h2 className='pol'>Políticas de Privacidad</h2>
      <h3 className='pol3'>
        Su privacidad es importante para nosotros en Voces Unidas. Respetamos su privacidad con respecto a cualquier información que podamos recopilar de usted a través de nuestro sitio web.
      </h3>
      <ol className='poli'>
        <li className='liP'>
          <strong>Confidencialidad:</strong> Nos comprometemos a mantener la información personal de nuestros usuarios en estricta confidencialidad. No compartiremos su información sin su consentimiento previo y explícito, salvo en los casos exigidos por la ley.
        </li>
        <li className='liP'>
          <strong>Consentimiento Informado:</strong> Requerimos el consentimiento explícito de los usuarios para recopilar, usar o compartir su información personal. Explicamos claramente cómo se utilizará la información en el momento de la recolección.
        </li>
        <li className='liP'>
          <strong>Protección de Datos:</strong> Implementamos medidas de seguridad avanzadas para proteger la información personal de nuestros usuarios contra accesos no autorizados, pérdida, robo o uso indebido.
        </li>
        <li className='liP'>
          <strong>Acceso y Rectificación:</strong> Los usuarios tienen el derecho de acceder a la información personal que hemos recopilado sobre ellos. Si la información es incorrecta o está desactualizada, los usuarios pueden solicitar su corrección en cualquier momento.
        </li>
        <li className='liP'>
          <strong>Propósito Limitado:</strong> La información personal recopilada se utilizará exclusivamente para los fines para los cuales fue proporcionada, como brindar asesoramiento legal y psicológico en casos de violencia.
        </li>
        <li className='liP'>
          <strong>No Discriminación:</strong> Nos comprometemos a no discriminar a ningún usuario en base a la información proporcionada. Todos los usuarios recibirán un trato justo e igualitario.
        </li>
        <li className='liP'>
          <strong>Eliminación de Datos:</strong> Los usuarios pueden solicitar la eliminación completa de su información personal cuando ya no sea necesaria para los fines especificados. Respetaremos y cumpliremos con estas solicitudes en la medida de lo posible.
        </li>
        <li className='liP'>
          <strong>Seguridad:</strong> Hemos implementado medidas técnicas y organizativas adecuadas para garantizar la seguridad de la información personal de nuestros usuarios, protegiéndola contra pérdidas, accesos no autorizados o divulgación.
        </li>
        <li className='liP'>
          <strong>Modificaciones a la Política de Privacidad:</strong> Nos reservamos el derecho de modificar esta Política de Privacidad en cualquier momento. Notificaremos a los usuarios sobre cualquier cambio importante a través de nuestro sitio web.
        </li>
        <li className='liP'>
          <strong>Contacto:</strong> Para cualquier duda o solicitud relacionada con la privacidad de sus datos, los usuarios pueden ponerse en contacto con nosotros a través de [dirección de correo electrónico o número de teléfono].
        </li>
      </ol>
      {/* Asegúrate que 'Anonima' sea una ruta válida */}
      <Link to="/anonima"> 
        <p className="aviso-privacidad">
          Regresar
        </p>
      </Link>
    </div>
  );
}

export default Politicas;