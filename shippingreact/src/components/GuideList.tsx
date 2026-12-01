import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store/store';
import { updateGuideStatus } from '../store/guidesSlice';
import { Guide } from './types/Guide';

interface GuideListProps {
  onViewHistory: (guide: Guide) => void;
}

const GuideList: React.FC<GuideListProps> = ({ onViewHistory }) => {
  const guides = useSelector((state: RootState) => state.guides.guides);
  const dispatch = useDispatch();
//states
  const getBadgeClass = (estado: string) => {
    if (estado === 'Pendiente') return 'badge--pending';
    if (estado === 'En transito') return 'badge--transit';
    if (estado === 'Entregado') return 'badge--delivered';
    return '';
  };

  return (
    <section id="lista" className="section">
      <h2 className="section__title">Lista de Guias</h2>

      <div className="table">
        <table className="table__content">
          <thead>
            <tr>
              <th className="table__header">Numero de Guia</th>
              <th className="table__header">Estado</th>
              <th className="table__header">Origen</th>
              <th className="table__header">Destino</th>
              <th className="table__header">Ultima Actualizacion</th>
              <th className="table__header">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {guides.map((guide) => (
              <tr key={guide.id} className="table__row">
                <td className="table__cell">{guide.id}</td>
                <td className="table__cell">
                  <span className={`badge ${getBadgeClass(guide.estado)}`}>
                    {guide.estado}
                  </span>
                </td>
                <td className="table__cell">{guide.origen}</td>
                <td className="table__cell">{guide.destino}</td>
                <td className="table__cell">{guide.ultimaActualizacion}</td>
                <td className="table__cell">
                  <button
                    className="btn btn--small"
                    onClick={() => dispatch(updateGuideStatus(guide.id))}
                    disabled={guide.estado === 'Entregado'}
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