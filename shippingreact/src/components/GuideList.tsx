import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '../store/store';
import { updateGuideStatus } from '../store/guidesSlice';
import { Guide } from './types/Guide';

interface GuideListProps {
  onViewHistory: (guide: Guide) => void;
}

const GuideList: React.FC<GuideListProps> = ({ onViewHistory }) => {
  const { guides, loading } = useSelector((state: RootState) => state.guides);
  const dispatch = useDispatch<AppDispatch>();

  const getBadgeClass = (status: string) => {
    if (status === 'Pendiente') return 'badge--pending';
    if (status === 'En transito') return 'badge--transit';
    if (status === 'Entregado') return 'badge--delivered';
    return '';
  };

  if (loading) {
    return <p>Cargando guías...</p>;
  }

  return (
    <section id="lista" className="section">
      <h2 className="section__title">Lista de Guías</h2>

      <div className="table">
        <table className="table__content">
          <thead>
            <tr>
              <th className="table__header">Número de Guía</th>
              <th className="table__header">Estado</th>
              <th className="table__header">Origen</th>
              <th className="table__header">Destino</th>
              <th className="table__header">Última Actualización</th>
              <th className="table__header">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {guides.map((guide) => (
              <tr key={guide.id} className="table__row">
                <td className="table__cell">{guide.trackingNumber}</td>
                <td className="table__cell">
                  <span className={`badge ${getBadgeClass(guide.currentStatus)}`}>
                    {guide.currentStatus}
                  </span>
                </td>
                <td className="table__cell">{guide.origin}</td>
                <td className="table__cell">{guide.destination}</td>
                <td className="table__cell">
                  {new Date(guide.updatedAt).toLocaleDateString()}
                </td>
                <td className="table__cell">
                  <button
                    className="btn btn--small"
                    onClick={() => dispatch(updateGuideStatus(guide.id))}
                    disabled={guide.currentStatus === 'Entregado'}
                  >
                    Actualizar
                  </button>
                  <button
                    className="btn btn--small btn--outline"
                    onClick={() => onViewHistory(guide)}
                  >
                    Historial
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default GuideList;