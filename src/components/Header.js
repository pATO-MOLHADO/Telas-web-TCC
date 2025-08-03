import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="container">
        <div className="nav-content">
          <Link to="/" className="logo">
            <img src="/images/logo.svg" alt="Cedro" className="logo-img" />
          </Link>
          <nav className="nav">
            <Link to="/" className="nav-link">Início</Link>
            <Link to="/sobre" className="nav-link">Sobre</Link>
            <Link to="/servicos" className="nav-link">Serviços</Link>
            <Link to="/recursos" className="nav-link">Recursos</Link>
            <Link to="/contato" className="nav-link">Contato</Link>
            <Link to="/login" className="btn btn-primary">Entrar</Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;