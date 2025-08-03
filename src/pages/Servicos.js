import React from 'react';
import './Servicos.css';

const Servicos = () => {
  return (
    <div className="servicos">
      <section className="servicos-hero section">
        <div className="container">
          <h1 className="text-center">Nossos Serviços</h1>
          <p className="text-center servicos-intro">
            Oferecemos uma gama completa de serviços especializados em saúde mental, focados no tratamento de vícios e depressão.
          </p>
        </div>
      </section>

      <section className="servicos-detalhes section">
        <div className="container">
          <div className="servicos-grid">
            <div className="servico-card">
              <h3>Terapia Individual</h3>
              <p>Atendimento personalizado com psicólogos especializados em vícios e depressão.</p>
              <ul>
                <li>Sessões de 50 minutos</li>
                <li>Abordagem cognitivo-comportamental</li>
                <li>Plano de tratamento individualizado</li>
              </ul>
              <a href="/contato" className="btn btn-primary">Agendar</a>
            </div>

            <div className="servico-card">
              <h3>Terapia em Grupo</h3>
              <p>Grupos de apoio para compartilhar experiências e estratégias de recuperação.</p>
              <ul>
                <li>Grupos de 6-8 pessoas</li>
                <li>Sessões semanais</li>
                <li>Ambiente seguro e acolhedor</li>
              </ul>
              <a href="/contato" className="btn btn-primary">Participar</a>
            </div>

            <div className="servico-card">
              <h3>Atendimento Online</h3>
              <p>Terapia à distância para maior comodidade e acessibilidade.</p>
              <ul>
                <li>Videochamadas seguras</li>
                <li>Horários flexíveis</li>
                <li>Mesma qualidade do presencial</li>
              </ul>
              <a href="/contato" className="btn btn-primary">Começar</a>
            </div>

            <div className="servico-card">
              <h3>Programa de Desintoxicação</h3>
              <p>Acompanhamento especializado durante o processo de desintoxicação.</p>
              <ul>
                <li>Monitoramento médico</li>
                <li>Suporte psicológico intensivo</li>
                <li>Plano de prevenção de recaídas</li>
              </ul>
              <a href="/contato" className="btn btn-primary">Consultar</a>
            </div>

            <div className="servico-card">
              <h3>Apoio Familiar</h3>
              <p>Orientação e suporte para familiares de pessoas em tratamento.</p>
              <ul>
                <li>Sessões de orientação</li>
                <li>Grupos de apoio familiar</li>
                <li>Estratégias de convivência</li>
              </ul>
              <a href="/contato" className="btn btn-primary">Participar</a>
            </div>

            <div className="servico-card">
              <h3>Recursos Educativos</h3>
              <p>Materiais e workshops sobre saúde mental e prevenção de recaídas.</p>
              <ul>
                <li>Workshops mensais</li>
                <li>Material educativo gratuito</li>
                <li>Técnicas de autoajuda</li>
              </ul>
              <a href="/recursos" className="btn btn-secondary">Acessar</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Servicos;