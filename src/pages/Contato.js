import React, { useState } from 'react';
import './Contato.css';

const Contato = () => {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefone: '',
    tipo: '',
    mensagem: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Mensagem enviada! Entraremos em contato em breve.');
    setFormData({
      nome: '',
      email: '',
      telefone: '',
      tipo: '',
      mensagem: ''
    });
  };

  return (
    <div className="contato">
      <section className="contato-hero section">
        <div className="container">
          <h1 className="text-center">Entre em Contato</h1>
          <p className="text-center contato-intro">
            Estamos aqui para ajudar. Entre em contato conosco para agendar uma consulta ou esclarecer dúvidas.
          </p>
        </div>
      </section>

      <section className="contato-content section">
        <div className="container">
          <div className="contato-grid">
            <div className="contato-info">
              <h2>Informações de Contato</h2>
              <div className="info-item">
                <h3>Telefone</h3>
                <p>(11) 9999-9999</p>
              </div>
              <div className="info-item">
                <h3>Email</h3>
                <p>contato@mentesaudavel.com.br</p>
              </div>
              <div className="info-item">
                <h3>Horário de Atendimento</h3>
                <p>Segunda a Sexta: 8h às 18h</p>
                <p>Sábado: 8h às 12h</p>
              </div>
              <div className="info-item">
                <h3>Emergência 24h</h3>
                <p>CVV: 188</p>
                <p>CAPS: 0800-644-0011</p>
              </div>
            </div>

            <div className="contato-form">
              <h2>Envie uma Mensagem</h2>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="nome">Nome Completo</label>
                  <input
                    type="text"
                    id="nome"
                    name="nome"
                    value={formData.nome}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="telefone">Telefone</label>
                  <input
                    type="tel"
                    id="telefone"
                    name="telefone"
                    value={formData.telefone}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="tipo">Tipo de Atendimento</label>
                  <select
                    id="tipo"
                    name="tipo"
                    value={formData.tipo}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Selecione uma opção</option>
                    <option value="individual">Terapia Individual</option>
                    <option value="grupo">Terapia em Grupo</option>
                    <option value="online">Atendimento Online</option>
                    <option value="desintoxicacao">Programa de Desintoxicação</option>
                    <option value="familiar">Apoio Familiar</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="mensagem">Mensagem</label>
                  <textarea
                    id="mensagem"
                    name="mensagem"
                    rows="5"
                    value={formData.mensagem}
                    onChange={handleChange}
                    placeholder="Conte-nos como podemos ajudar..."
                    required
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary">Enviar Mensagem</button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contato;