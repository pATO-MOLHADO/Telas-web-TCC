import React from 'react';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1>Você não está sozinho</h1>
            <p>Oferecemos apoio psicológico especializado para pessoas que enfrentam vícios e depressão. Nossa equipe está aqui para ajudar você a encontrar o caminho para uma vida mais saudável.</p>
            <div className="hero-buttons">
              <a href="/contato" className="btn btn-primary">Buscar Ajuda</a>
              <a href="/recursos" className="btn btn-secondary">Recursos Gratuitos</a>
            </div>
          </div>
        </div>
      </section>

      <section className="services-preview section">
        <div className="container">
          <h2 className="text-center">Como Podemos Ajudar</h2>
          <div className="services-grid">
            <div className="service-card">
              <h3>Terapia Individual</h3>
              <p>Sessões personalizadas para tratar vícios e depressão com profissionais especializados.</p>
            </div>
            <div className="service-card">
              <h3>Grupos de Apoio</h3>
              <p>Conecte-se com pessoas que passam por experiências similares em um ambiente seguro.</p>
            </div>
            <div className="service-card">
              <h3>Recursos Online</h3>
              <p>Acesso a materiais educativos, exercícios e ferramentas de autoajuda.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <div className="cta-content text-center">
            <h2>Pronto para dar o primeiro passo?</h2>
            <p>Nossa equipe está disponível para oferecer o suporte que você precisa.</p>
            <a href="/contato" className="btn btn-primary">Agendar Consulta</a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;