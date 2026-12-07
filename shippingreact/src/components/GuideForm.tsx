import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { createGuide } from '../store/guidesSlice';
import { RootState, AppDispatch } from '../store/store';
import { GuideStatus } from './types/Guide';

const GuideForm: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { guides } = useSelector((state: RootState) => state.guides);

  const [trackingNumber, setTrackingNumber] = useState('');
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [currentStatus, setCurrentStatus] = useState<GuideStatus | ''>('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!trackingNumber || !origin || !destination || !currentStatus) {
      setError('Todos los campos son obligatorios.');
      return;
    }

    const exists = guides.some(
      (g) => g.trackingNumber.toLowerCase() === trackingNumber.toLowerCase()
    );

    if (exists) {
      setError('El número de guía ya existe.');
      return;
    }

    try {
      await dispatch(
        createGuide({
          trackingNumber,
          origin,
          destination,
          currentStatus: currentStatus as GuideStatus,
        })
      ).unwrap();

      // Reset form
      setTrackingNumber('');
      setOrigin('');
      setDestination('');
      setCurrentStatus('');
    } catch (err) {
      setError('Error al registrar la guía. Intenta de nuevo.');
    }
  };

  return (
    <section id="registro" className="section">
      <h2 className="section__title">Registro de Guías</h2>

      <form className="form" onSubmit={handleSubmit}>
        {error && <div className="form__error">{error}</div>}

        <div className="form__group">
          <label htmlFor="trackingNumber" className="form__label">Número de Guía</label>
          <input
            id="trackingNumber"
            type="text"
            className="form__input"
            value={trackingNumber}
            onChange={(e) => setTrackingNumber(e.target.value)}
            placeholder="Ej: HE-458921"
          />
        </div>

        <div className="form__row">
          <div className="form__group">
            <label htmlFor="origin" className="form__label">Origen</label>
            <input
              id="origin"
              type="text"
              className="form__input"
              value={origin}
              onChange={(e) => setOrigin(e.target.value)}
              placeholder="Ciudad de origen"
            />
          </div>

          <div className="form__group">
            <label htmlFor="destination" className="form__label">Destino</label>
            <input
              id="destination"
              type="text"
              className="form__input"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder="Ciudad de destino"
            />
          </div>
        </div>

        <div className="form__group">
          <label htmlFor="currentStatus" className="form__label">Estado inicial</label>
          <select
            id="currentStatus"
            className="form__select"
            value={currentStatus}
            onChange={(e) => setCurrentStatus(e.target.value as GuideStatus | '')}
          >
            <option value="">Selecciona un estado</option>
            <option value="Pendiente">Pendiente</option>
            <option value="En transito">En tránsito</option>
            <option value="Entregado">Entregado</option>
          </select>
        </div>

        <button type="submit" className="btn btn--primary">
          Registrar Guía
        </button>
      </form>
    </section>
  );
};

export default GuideForm;