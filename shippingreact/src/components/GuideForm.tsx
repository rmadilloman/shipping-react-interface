import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addGuide } from '../store/guidesSlice';
import { RootState } from '../store/store';
import { Guide, GuideStatus } from './types/Guide';

const GuideForm: React.FC = () => {
  const dispatch = useDispatch();
  const existingGuides = useSelector((state: RootState) => state.guides.guides);

  const [numeroGuia, setNumeroGuia] = useState('');
  const [origen, setOrigen] = useState('');
  const [destino, setDestino] = useState('');
  const [destinatario, setDestinatario] = useState('');
  const [fecha, setFecha] = useState('');
  const [estado, setEstado] = useState<GuideStatus | ''>('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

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
      estado: estado as GuideStatus,
      origen,
      destino,
      destinatario,
      fechaCreacion: fecha,
      ultimaActualizacion: fecha,
      historial: [{ estado: estado as GuideStatus, fecha: now }],
    };

    dispatch(addGuide(newGuide));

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
          <label htmlFor="numeroGuia" className="form__label">Numero de Guia</label>
          <input
            id="numeroGuia"
            type="text"
            className="form__input"
            value={numeroGuia}
            onChange={(e) => setNumeroGuia(e.target.value)}
            placeholder="Ej: HE-458921"
          />
        </div>

        <div className="form__row">
          <div className="form__group">
            <label htmlFor="origen" className="form__label">Origen</label>
            <input
              id="origen"
              type="text"
              className="form__input"
              value={origen}
              onChange={(e) => setOrigen(e.target.value)}
              placeholder="Ciudad de origen"
            />
          </div>

          <div className="form__group">
            <label htmlFor="destino" className="form__label">Destino</label>
            <input
              id="destino"
              type="text"
              className="form__input"
              value={destino}
              onChange={(e) => setDestino(e.target.value)}
              placeholder="Ciudad de destino"
            />
          </div>
        </div>

        <div className="form__group">
          <label htmlFor="destinatario" className="form__label">Destinatario</label>
          <input
            id="destinatario"
            type="text"
            className="form__input"
            value={destinatario}
            onChange={(e) => setDestinatario(e.target.value)}
            placeholder="Nombre completo"
          />
        </div>

        <div className="form__row">
          <div className="form__group">
            <label htmlFor="fecha" className="form__label">Fecha de creacion</label>
            <input
              id="fecha"
              type="date"
              className="form__input"
              value={fecha}
              onChange={(e) => setFecha(e.target.value)}
            />
          </div>

          <div className="form__group">
            <label htmlFor="estado" className="form__label">Estado inicial</label>
            <select
              id="estado"
              className="form__select"
              value={estado}
              onChange={(e) => setEstado(e.target.value as GuideStatus | '')}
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