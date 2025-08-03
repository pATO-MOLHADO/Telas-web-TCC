import React, { useState } from 'react';
import './Recursos.css';

const Recursos = () => {
  const [activeExercise, setActiveExercise] = useState(null);
  const [breathingActive, setBreathingActive] = useState(false);
  const [breathingPhase, setBreathingPhase] = useState('inhale');

  const startBreathingExercise = () => {
    setBreathingActive(true);
    const cycle = () => {
      setBreathingPhase('inhale');
      setTimeout(() => setBreathingPhase('hold'), 4000);
      setTimeout(() => setBreathingPhase('exhale'), 11000);
      setTimeout(() => setBreathingPhase('pause'), 19000);
      setTimeout(cycle, 20000);
    };
    cycle();
  };

  const stopBreathingExercise = () => {
    setBreathingActive(false);
    setBreathingPhase('inhale');
  };

  return (
    <div className="recursos">
      <section className="recursos-hero section">
        <div className="container">
          <h1 className="text-center animate-fadeInUp">Recursos Gratuitos</h1>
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
              <div className="recurso-card breathing-card">
                <h3>Respiração 4-7-8</h3>
                <p>Técnica para reduzir ansiedade e promover relaxamento.</p>
                
                <div className="breathing-visual">
                  <div className={`breathing-circle ${breathingActive ? breathingPhase : ''}`}>
                    <div className="breathing-text">
                      {!breathingActive ? 'Clique para iniciar' : 
                       breathingPhase === 'inhale' ? 'Inspire (4s)' :
                       breathingPhase === 'hold' ? 'Segure (7s)' :
                       breathingPhase === 'exhale' ? 'Expire (8s)' : 'Pausa'}
                    </div>
                  </div>
                </div>
                
                <div className="breathing-controls">
                  {!breathingActive ? (
                    <button className="btn btn-primary" onClick={startBreathingExercise}>
                      Iniciar Exercício
                    </button>
                  ) : (
                    <button className="btn btn-secondary" onClick={stopBreathingExercise}>
                      Parar Exercício
                    </button>
                  )}
                </div>
                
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
              <div className="recurso-card mindfulness-card">
                <h3>Meditação dos 5 Sentidos</h3>
                <p>Exercício para se conectar com o momento presente.</p>
                
                <div className="mindfulness-interactive">
                  <div className="sense-items">
                    <div className="sense-item" onClick={() => setActiveExercise(activeExercise === 'see' ? null : 'see')}>
                      <div className="sense-icon">👁️</div>
                      <strong>5 coisas que você pode VER</strong>
                      {activeExercise === 'see' && (
                        <div className="sense-details">
                          <p>Olhe ao seu redor e identifique 5 objetos diferentes. Observe suas cores, formas e texturas.</p>
                        </div>
                      )}
                    </div>
                    
                    <div className="sense-item" onClick={() => setActiveExercise(activeExercise === 'touch' ? null : 'touch')}>
                      <div className="sense-icon">✋</div>
                      <strong>4 coisas que você pode TOCAR</strong>
                      {activeExercise === 'touch' && (
                        <div className="sense-details">
                          <p>Toque em 4 objetos próximos. Sinta suas texturas, temperatura e peso.</p>
                        </div>
                      )}
                    </div>
                    
                    <div className="sense-item" onClick={() => setActiveExercise(activeExercise === 'hear' ? null : 'hear')}>
                      <div className="sense-icon">👂</div>
                      <strong>3 coisas que você pode OUVIR</strong>
                      {activeExercise === 'hear' && (
                        <div className="sense-details">
                          <p>Feche os olhos e identifique 3 sons diferentes ao seu redor.</p>
                        </div>
                      )}
                    </div>
                    
                    <div className="sense-item" onClick={() => setActiveExercise(activeExercise === 'smell' ? null : 'smell')}>
                      <div className="sense-icon">👃</div>
                      <strong>2 coisas que você pode CHEIRAR</strong>
                      {activeExercise === 'smell' && (
                        <div className="sense-details">
                          <p>Respire profundamente e identifique 2 aromas diferentes.</p>
                        </div>
                      )}
                    </div>
                    
                    <div className="sense-item" onClick={() => setActiveExercise(activeExercise === 'taste' ? null : 'taste')}>
                      <div className="sense-icon">👅</div>
                      <strong>1 coisa que você pode SABOREAR</strong>
                      {activeExercise === 'taste' && (
                        <div className="sense-details">
                          <p>Concentre-se no sabor em sua boca ou tome um gole de água mindfully.</p>
                        </div>
                      )}
                    </div>
                  </div>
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