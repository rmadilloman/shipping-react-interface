import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="header">
      <div className="header__container">
        <div className="header__logo">
          <img src={`${process.env.PUBLIC_URL}/logo-dark.png`} alt="Hound Express Logo" className="header__logo-img" />
        </div>

        <nav className="header__nav">
          <a href="#inicio" className="header__nav-link">Inicio</a>
          <a href="#registro" className="header__nav-link">Registro de Guias</a>
          <a href="#estado" className="header__nav-link">Estado General</a>
          <a href="#lista" className="header__nav-link">Lista de Guias</a>
          <a href="#buscar" className="header__nav-link">Buscar Guias</a>
          <a href="#historial" className="header__nav-link">Historial</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;