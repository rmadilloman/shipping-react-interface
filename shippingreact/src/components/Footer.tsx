import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__logo">
          <img src={`${process.env.PUBLIC_URL}/logo-dark.png`} alt="Hound Express" className="footer__logo-img" />
        </div>

        <div className="footer__links">
          <a href="#estado" className="footer__link">Contacto</a>
          <a href="#estado" className="footer__link">Politica de Privacidad</a>
          <a href="#estado" className="footer__link">Terminos de Uso</a>
        </div>

        <p className="footer__copyright">
          © 2026 Hound Express. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
};

export default Footer;