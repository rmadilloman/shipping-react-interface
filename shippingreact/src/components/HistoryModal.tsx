import React from 'react';
import { Guide } from './types/Guide';

interface HistoryModalProps {
  guide: Guide;
  onClose: () => void;
}

const HistoryModal: React.FC<HistoryModalProps> = ({ guide, onClose }) => {
  return (
    <div className="modal modal--active" onClick={onClose}>
      <div className="modal__content" onClick={(e) => e.stopPropagation()}>
        <div className="modal__header">
          <h3 className="modal__title">Historial de la Guía</h3>
          <button className="modal__close" onClick={onClose}>
            &times;
          </button>
        </div>

        <div className="modal__body">
          <p><strong>Guía:</strong> {guide.trackingNumber}</p>
          <p><strong>Origen:</strong> {guide.origin}</p>
          <p><strong>Destino:</strong> {guide.destination}</p>
          <hr />

          {guide.historial && guide.historial.length > 0 ? (
            guide.historial.map((item, index) => (
              <div key={index} className="historial-item">
                <strong>{item.status}</strong>
                <br />
                <small>{new Date(item.timestamp).toLocaleString()}</small>
                {item.updatedBy && (
                  <>
                    <br />
                    <small>Por: {item.updatedBy}</small>
                  </>
                )}
              </div>
            ))
          ) : (
            <p>No hay historial disponible.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default HistoryModal;