import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store/store';

const StatsPanel: React.FC = () => {
  const { guides } = useSelector((state: RootState) => state.guides);

  const total = guides.length;
  const enTransito = guides.filter(g => g.currentStatus === "En transito").length;
  const entregadas = guides.filter(g => g.currentStatus === "Entregado").length;

  return (
    <section id="estado" className="section">
      <h2 className="section__title">Estado General</h2>

      <div className="stats">
        <div className="stats__card">
          <h3 className="stats__label">Guías Activas</h3>
          <p className="stats__number">{total}</p>
        </div>
        <div className="stats__card">
          <h3 className="stats__label">En Tránsito</h3>
          <p className="stats__number">{enTransito}</p>
        </div>
        <div className="stats__card">
          <h3 className="stats__label">Entregadas</h3>
          <p className="stats__number">{entregadas}</p>
        </div>
      </div>
    </section>
  );
};

export default StatsPanel;