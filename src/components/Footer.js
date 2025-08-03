import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Mente Saudável</h3>
            <p>Oferecemos apoio psicológico especializado para pessoas que enfrentam vícios e depressão.</p>
          </div>
          <div className="footer-section">
            <h4>Links Úteis</h4>
            <ul>
              <li><a href="/sobre">Sobre Nós</a></li>
              <li><a href="/servicos">Serviços</a></li>
              <li><a href="/recursos">Recursos</a></li>
              <li><a href="/contato">Contato</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Emergência</h4>
            <p>CVV: 188</p>
            <p>CAPS: 0800-644-0011</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 Mente Saudável. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;