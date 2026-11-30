import React from 'react';

const Banner: React.FC = () => {
  return (
    <section id="inicio" className="banner">
      <div className="banner__content">
        <h1 className="banner__title">Hound Express</h1>
        <p className="banner__slogan">Seguimiento confiable de tus envios en tiempo real</p>
      </div>
    </section>
  );
};

export default Banner;