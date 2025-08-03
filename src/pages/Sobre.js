import React from 'react';
import './Sobre.css';

const Sobre = () => {
  return (
    <div className="sobre">
      <section className="sobre-hero section">
        <div className="container">
          <h1 className="text-center">Sobre Nós</h1>
          <p className="text-center sobre-intro">
            Somos uma plataforma dedicada a oferecer apoio psicológico especializado para pessoas que enfrentam vícios e depressão.
          </p>
        </div>
      </section>

      <section className="missao section">
        <div className="container">
          <div className="missao-content">
            <div className="missao-text">
              <h2>Nossa Missão</h2>
              <p>
                Proporcionar um ambiente seguro e acolhedor onde pessoas que lutam contra vícios e depressão possam encontrar o apoio necessário para sua recuperação e bem-estar mental.
              </p>
              <p>
                Acreditamos que todos merecem uma segunda chance e que, com o suporte adequado, é possível superar os desafios da saúde mental.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="valores section">
        <div className="container">
          <h2 className="text-center">Nossos Valores</h2>
          <div className="valores-grid">
            <div className="valor-card">
              <h3>Empatia</h3>
              <p>Compreendemos as dificuldades enfrentadas e oferecemos apoio sem julgamentos.</p>
            </div>
            <div className="valor-card">
              <h3>Confidencialidade</h3>
              <p>Garantimos total privacidade e sigilo em todos os atendimentos.</p>
            </div>
            <div className="valor-card">
              <h3>Profissionalismo</h3>
              <p>Nossa equipe é formada por profissionais qualificados e experientes.</p>
            </div>
            <div className="valor-card">
              <h3>Acessibilidade</h3>
              <p>Tornamos o apoio psicológico acessível a todas as pessoas que precisam.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Sobre;