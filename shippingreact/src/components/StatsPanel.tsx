import React from 'react';
import { Guide } from './types/Guide';

interface StatsPanelProps {
  guides: Guide[];
}

const StatsPanel: React.FC<StatsPanelProps> = ({ guides }) => {
  const total = guides.length;
  const enTransito = guides.filter(g => g.estado === "En transito").length;
  const entregadas = guides.filter(g => g.estado === "Entregado").length;

  return (
    <section id="estado" className="section">
      <h2 className="section__title">Estado General</h2>

      <div className="stats">
        <div className="stats__card">
          <h3 className="stats__label">Guias Activas</h3>
          <p className="stats__number">{total}</p>
        </div>

        <div className="stats__card">
          <h3 className="stats__label">En Transito</h3>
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