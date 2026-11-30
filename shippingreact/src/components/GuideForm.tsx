import React, { useState } from 'react';
import type { SubmitEvent } from 'react';
import { Guide } from './types/Guide';

interface GuideFormProps {
  onAddGuide: (guide: Guide) => void;
  existingGuides: Guide[];
}

const GuideForm: React.FC<GuideFormProps> = ({ onAddGuide, existingGuides }) => {
  const [numeroGuia, setNumeroGuia] = useState('');
  const [origen, setOrigen] = useState('');
  const [destino, setDestino] = useState('');
  const [destinatario, setDestinatario] = useState('');
  const [fecha, setFecha] = useState('');
  const [estado, setEstado] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    // Validations
    if (!numeroGuia || !origen || !destino || !destinatario || !fecha || !estado) {
      setError('Todos los campos son obligatorios.');
      return;
    }

    const exists = existingGuides.some(
      (g) => g.id.toLowerCase() === numeroGuia.toLowerCase()
    );

    if (exists) {
      setError('El numero de guia ya existe. Debe ser unico.');
      return;
    }

    const now = new Date().toISOString().slice(0, 16).replace('T', ' ');

    const newGuide: Guide = {
      id: numeroGuia,
      estado,
      origen,
      destino,
      destinatario,
      fechaCreacion: fecha,
      ultimaActualizacion: fecha,
      historial: [{ estado, fecha: now }],
    };

    onAddGuide(newGuide);

    // Reset form
    setNumeroGuia('');
    setOrigen('');
    setDestino('');
    setDestinatario('');
    setFecha('');
    setEstado('');
  };

  return (
    <section id="registro" className="section">
      <h2 className="section__title">Registro de Guias</h2>

      <form className="form" onSubmit={handleSubmit}>
        {error && <div className="form__error">{error}</div>}

        <div className="form__group">
          <label className="form__label">Numero de Guia</label>
          <input
            type="text"
            className="form__input"
            value={numeroGuia}
            onChange={(e) => setNumeroGuia(e.target.value)}
            placeholder="Ej: HE-458921"
          />
        </div>

        <div className="form__row">
          <div className="form__group">
            <label className="form__label">Origen</label>
            <input
              type="text"
              className="form__input"
              value={origen}
              onChange={(e) => setOrigen(e.target.value)}
              placeholder="Ciudad de origen"
            />
          </div>

          <div className="form__group">
            <label className="form__label">Destino</label>
            <input
              type="text"
              className="form__input"
              value={destino}
              onChange={(e) => setDestino(e.target.value)}
              placeholder="Ciudad de destino"
            />
          </div>
        </div>

        <div className="form__group">
          <label className="form__label">Destinatario</label>
          <input
            type="text"
            className="form__input"
            value={destinatario}
            onChange={(e) => setDestinatario(e.target.value)}
            placeholder="Nombre completo"
          />
        </div>

        <div className="form__row">
          <div className="form__group">
            <label className="form__label">Fecha de creacion</label>
            <input
              type="date"
              className="form__input"
              value={fecha}
              onChange={(e) => setFecha(e.target.value)}
            />
          </div>

          <div className="form__group">
            <label className="form__label">Estado inicial</label>
            <select
              className="form__select"
              value={estado}
              onChange={(e) => setEstado(e.target.value)}
            >
              <option value="">Selecciona un estado</option>
              <option value="Pendiente">Pendiente</option>
              <option value="En transito">En transito</option>
              <option value="Entregado">Entregado</option>
            </select>
          </div>
        </div>

        <button type="submit" className="btn btn--primary">
          Registrar Guia
        </button>
      </form>
    </section>
  );
};

export default GuideForm;