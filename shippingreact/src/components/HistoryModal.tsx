import React from 'react';
import { Guide } from './types/Guide';

interface HistoryModalProps {
  guide: Guide;
  onClose: () => void;
}

const HistoryModal: React.FC<HistoryModalProps> = ({ guide, onClose }) => {
  return (
    <div className="modal modal--active" role="dialog" onClick={onClose}>
      <div
        className="modal__content"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal__header">
          <h3 className="modal__title">Historial de la Guia</h3>
          <button className="modal__close" aria-label="Cerrar Historial" onClick={onClose}>
            &times;
          </button>
        </div>

        <div className="modal__body">
          <p><strong>Guia:</strong> {guide.id}</p>
          <p><strong>Destinatario:</strong> {guide.destinatario}</p>
          <hr />

          {guide.historial.map((item, index) => (
            <div key={index} className="historial-item">
              <strong>{item.estado}</strong>
              <br />
              <small>{item.fecha}</small>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HistoryModal;