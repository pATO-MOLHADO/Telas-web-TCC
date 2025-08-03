import React from 'react';
import './Recursos.css';

const Recursos = () => {
  return (
    <div className="recursos">
      <section className="recursos-hero section">
        <div className="container">
          <h1 className="text-center">Recursos Gratuitos</h1>
          <p className="text-center recursos-intro">
            Acesse materiais educativos, exercícios e ferramentas para apoiar sua jornada de recuperação.
          </p>
        </div>
      </section>

      <section className="recursos-content section">
        <div className="container">
          <div className="recursos-grid">
            <div className="recurso-categoria">
              <h2>Exercícios de Respiração</h2>
              <div className="recurso-card">
                <h3>Respiração 4-7-8</h3>
                <p>Técnica para reduzir ansiedade e promover relaxamento.</p>
                <div className="exercicio-steps">
                  <p><strong>1.</strong> Inspire pelo nariz por 4 segundos</p>
                  <p><strong>2.</strong> Segure a respiração por 7 segundos</p>
                  <p><strong>3.</strong> Expire pela boca por 8 segundos</p>
                  <p><strong>4.</strong> Repita 4 vezes</p>
                </div>
              </div>
            </div>

            <div className="recurso-categoria">
              <h2>Técnicas de Mindfulness</h2>
              <div className="recurso-card">
                <h3>Meditação dos 5 Sentidos</h3>
                <p>Exercício para se conectar com o momento presente.</p>
                <div className="exercicio-steps">
                  <p><strong>5 coisas</strong> que você pode ver</p>
                  <p><strong>4 coisas</strong> que você pode tocar</p>
                  <p><strong>3 coisas</strong> que você pode ouvir</p>
                  <p><strong>2 coisas</strong> que você pode cheirar</p>
                  <p><strong>1 coisa</strong> que você pode saborear</p>
                </div>
              </div>
            </div>

            <div className="recurso-categoria">
              <h2>Diário de Emoções</h2>
              <div className="recurso-card">
                <h3>Como usar</h3>
                <p>Registre suas emoções diariamente para identificar padrões.</p>
                <div className="exercicio-steps">
                  <p><strong>Manhã:</strong> Como você se sente ao acordar?</p>
                  <p><strong>Tarde:</strong> Que emoções surgiram durante o dia?</p>
                  <p><strong>Noite:</strong> Reflita sobre os momentos do dia</p>
                  <p><strong>Gatilhos:</strong> O que desencadeou essas emoções?</p>
                </div>
              </div>
            </div>

            <div className="recurso-categoria">
              <h2>Números de Emergência</h2>
              <div className="recurso-card emergencia">
                <h3>Precisa de ajuda imediata?</h3>
                <div className="contatos-emergencia">
                  <div className="contato">
                    <strong>CVV - Centro de Valorização da Vida</strong>
                    <p>188 (24h, gratuito)</p>
                  </div>
                  <div className="contato">
                    <strong>CAPS - Centro de Atenção Psicossocial</strong>
                    <p>0800-644-0011</p>
                  </div>
                  <div className="contato">
                    <strong>SAMU</strong>
                    <p>192</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Recursos;