import React from 'react';

const DenunciaAnonima = () => {
  const onSubmitHandler = async (e) => {
    e.preventDefault();

    const url = 'http://localhost:4000/api/denuncias';
    const nombreV = e.target.nombre.value; // Cambié a 'nombre' para que coincida con el input
    const correoV = e.target.email.value; // Cambié a 'email' para que coincida con el input
    const telefono = e.target.telefono.value;
    const nombreD = e.target.nombre_denunciado.value; // Cambié a 'nombre_denunciado' para que coincida con el input
    const fecha = e.target.fecha.value;
    const hora = e.target.hora.value;
    const hechos = e.target.descripcion.value; // Cambié a 'descripcion' para que coincida con el textarea
    const testigo1 = e.target.testigo1.value;
    const testigo2 = e.target.testigo2.value;
    const evidenciaSiNo = e.target.evidencia.value; // Cambié a 'evidencia' para que coincida con el select
    const descripcionEvidencia = e.target.descripcion_evidencia.value; // Cambié a 'descripcion_evidencia' para que coincida con el textarea

    try {
      const res = await fetch(url, {
        method: "POST",
        body: JSON.stringify({
          nombreV,
          correoV,
          telefono,
          nombreD,
          fecha,
          hora,
          hechos,
          testigo1,
          testigo2,
          evidenciaSiNo,
          descripcionEvidencia
        }),
        headers: {
          "Content-Type": "application/json"
        }
      });

      if (!res.ok) {
        throw new Error('Error al enviar la denuncia');
      }

      const data = await res.json();
      console.log(data);
      alert('Tu denuncia fue enviada correctamente!');
      window.location.href = "/denuncias";
      
    } catch (error) {
      console.error('Error:', error);
      alert('Hubo un problema al enviar tu denuncia. Intenta nuevamente.');
    }
  };

  return (
    <div className="containerDA">
      <h1 className='DA'>Formulario de Denuncia Anónima</h1>
      <form onSubmit={onSubmitHandler} method="post">
        <fieldset className='DA'>
          <legend className='DA_'>Datos del Denunciante (opcional)</legend>
          <label className='DAL' htmlFor="nombre">Nombre:</label>
          <input className='IDA' type="text" id="nombre" name="nombre" /><br />

          <label className='DAL' htmlFor="email">Correo electrónico:</label>
          <input className='DAI' type="email" id="correoV" name="email" /><br />

          <label className='DAL' htmlFor="telefono">Teléfono:</label>
          <input className='IDA' type="tel" id="telefono" name="telefono" /><br />
        </fieldset>

        <fieldset className='DA'>
          <legend className='DA_'>Datos del Denunciado</legend>
          <label className='DAL' htmlFor="nombre_denunciado">Nombre completo:</label>
          <input className='IDA' type="text" id="nombre_denunciado" name="nombre_denunciado" required /><br />
        </fieldset>

        <fieldset className='DA'>
          <legend className='DA_'>Descripción de los Hechos</legend>
          <label className='DAL' htmlFor="fecha">Fecha de los hechos:</label>
          <input className='IDA' type="date" id="fecha" name="fecha" /><br />

          <label className='DAL' htmlFor="hora">Hora aproximada:</label>
          <input className='IDA' type="time" id="hora" name="hora" /><br />

          <label className='DAL' htmlFor="descripcion">Descripción detallada de los hechos:</label><br />
          <textarea className='textarea' id="hechos" name="descripcion" rows="4" required></textarea><br />
        </fieldset>

        <fieldset className='DA'>
          <legend className='DA_'>Testigos (si los hay)</legend>
          <label className='DAL' htmlFor="testigo1">Nombre y contacto de testigo 1:</label><br />
          <input className='IDA' type="text" id="testigo1" name="testigo1" /><br />

          <label className='DAL' htmlFor="testigo2">Nombre y contacto de testigo 2:</label><br />
          <input className='IDA' type="text" id="testigo2" name="testigo2" /><br />
        </fieldset>

        <fieldset className='DA'>
          <legend className='DA_'>Evidencias</legend>
          <label className='DAL' htmlFor="evidencia">¿Cuenta con evidencia que respalde su denuncia?</label><br />
          <select className='SEL' id="evidenciaSiNo" name="evidencia">
            <option className='OP' value="">Seleccione...</option>
            <option className='OP' value="si">Sí</option>
            <option className='OP' value="no">No</option>
          </select><br />

          <label className='DAL' htmlFor="descripcion_evidencia">Descripción de las evidencias disponibles:</label><br />
          <textarea className='textarea' id="descripcionEvidencia" name="descripcion_evidencia" rows="4"></textarea><br />
        </fieldset>

        <fieldset className='DA'>
          <legend className='DA_'>Solicitud</legend>
          <p className='PDA'>Solicito que se investigue la situación denunciada y se tomen las acciones pertinentes.</p>
        </fieldset>

        <button className='bt' type="submit">Enviar Denuncia</button>
      </form>
    </div>
  );
}

export default DenunciaAnonima;