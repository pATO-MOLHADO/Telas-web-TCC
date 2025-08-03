import React, { useEffect, useState } from 'react';
import './Home.css';

const Home = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-background"></div>
        <div className="container">
          <div className={`hero-content ${isVisible ? 'animate-fadeInUp' : ''}`}>
            <h1>Você não está sozinho</h1>
            <p>Oferecemos apoio psicológico especializado para pessoas que enfrentam vícios e depressão. Nossa equipe está aqui para ajudar você a encontrar o caminho para uma vida mais saudável.</p>
            <div className="hero-buttons">
              <a href="/contato" className="btn btn-primary">Buscar Ajuda</a>
              <a href="/recursos" className="btn btn-secondary">Recursos Gratuitos</a>
            </div>
          </div>
        </div>
        <div className="hero-stats">
          <div className="container">
            <div className="stats-grid">
              <div className="stat-item">
                <h3>500+</h3>
                <p>Pessoas Ajudadas</p>
              </div>
              <div className="stat-item">
                <h3>24/7</h3>
                <p>Suporte Disponível</p>
              </div>
              <div className="stat-item">
                <h3>95%</h3>
                <p>Taxa de Sucesso</p>
              </div>
              <div className="stat-item">
                <h3>5+</h3>
                <p>Anos de Experiência</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="services-preview section">
        <div className="container">
          <div className="section-header">
            <h2 className="text-center">Como Podemos Ajudar</h2>
            <p className="text-center section-subtitle">Oferecemos uma abordagem completa e personalizada para sua recuperação</p>
          </div>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">🧠</div>
              <h3>Terapia Individual</h3>
              <p>Sessões personalizadas para tratar vícios e depressão com profissionais especializados.</p>
              <a href="/servicos" className="service-link">Saiba mais →</a>
            </div>
            <div className="service-card">
              <div className="service-icon">👥</div>
              <h3>Grupos de Apoio</h3>
              <p>Conecte-se com pessoas que passam por experiências similares em um ambiente seguro.</p>
              <a href="/servicos" className="service-link">Saiba mais →</a>
            </div>
            <div className="service-card">
              <div className="service-icon">💻</div>
              <h3>Recursos Online</h3>
              <p>Acesso a materiais educativos, exercícios e ferramentas de autoajuda.</p>
              <a href="/recursos" className="service-link">Saiba mais →</a>
            </div>
          </div>
        </div>
      </section>

      <section className="testimonials section">
        <div className="container">
          <h2 className="text-center">O que nossos pacientes dizem</h2>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>"O apoio que recebi aqui mudou minha vida. Finalmente consegui superar meus vícios e encontrar paz interior."</p>
                <div className="testimonial-author">
                  <strong>Maria S.</strong>
                  <span>Paciente há 2 anos</span>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>"A terapia em grupo me mostrou que não estava sozinho. Hoje sou uma pessoa completamente diferente."</p>
                <div className="testimonial-author">
                  <strong>João P.</strong>
                  <span>Paciente há 1 ano</span>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>"Os recursos online me ajudaram nos momentos mais difíceis. Sempre tive apoio quando precisei."</p>
                <div className="testimonial-author">
                  <strong>Ana L.</strong>
                  <span>Paciente há 6 meses</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="emergency-section section">
        <div className="container">
          <div className="emergency-card">
            <h2>Precisa de Ajuda Imediata?</h2>
            <p>Se você está em crise, não hesite em buscar ajuda profissional imediatamente.</p>
            <div className="emergency-contacts">
              <div className="emergency-item">
                <strong>CVV - Centro de Valorização da Vida</strong>
                <span>188 (24h, gratuito)</span>
              </div>
              <div className="emergency-item">
                <strong>CAPS - Centro de Atenção Psicossocial</strong>
                <span>0800-644-0011</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <div className="cta-content text-center">
            <h2>Pronto para dar o primeiro passo?</h2>
            <p>Nossa equipe está disponível para oferecer o suporte que você precisa.</p>
            <div className="cta-buttons">
              <a href="/contato" className="btn btn-primary">Agendar Consulta</a>
              <a href="/sobre" className="btn btn-outline">Conhecer Nossa Equipe</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;