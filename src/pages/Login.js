import React, { useState } from 'react';
import './Login.css';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: '',
    senha: '',
    nome: '',
    confirmarSenha: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLogin) {
      alert('Login realizado com sucesso!');
    } else {
      if (formData.senha !== formData.confirmarSenha) {
        alert('As senhas não coincidem!');
        return;
      }
      alert('Cadastro realizado com sucesso!');
    }
  };

  return (
    <div className="login">
      <div className="login-container">
        <div className="login-form">
          <h2>{isLogin ? 'Entrar' : 'Criar Conta'}</h2>
          <p className="login-subtitle">
            {isLogin 
              ? 'Acesse sua conta para continuar seu tratamento' 
              : 'Crie sua conta para começar sua jornada de recuperação'
            }
          </p>

          <form onSubmit={handleSubmit}>
            {!isLogin && (
              <div className="form-group">
                <label htmlFor="nome">Nome Completo</label>
                <input
                  type="text"
                  id="nome"
                  name="nome"
                  value={formData.nome}
                  onChange={handleChange}
                  required={!isLogin}
                />
              </div>
            )}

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
              <label htmlFor="senha">Senha</label>
              <input
                type="password"
                id="senha"
                name="senha"
                value={formData.senha}
                onChange={handleChange}
                required
              />
            </div>

            {!isLogin && (
              <div className="form-group">
                <label htmlFor="confirmarSenha">Confirmar Senha</label>
                <input
                  type="password"
                  id="confirmarSenha"
                  name="confirmarSenha"
                  value={formData.confirmarSenha}
                  onChange={handleChange}
                  required={!isLogin}
                />
              </div>
            )}

            <button type="submit" className="btn btn-primary login-btn">
              {isLogin ? 'Entrar' : 'Criar Conta'}
            </button>
          </form>

          <div className="login-switch">
            <p>
              {isLogin ? 'Não tem uma conta?' : 'Já tem uma conta?'}
              <button 
                type="button" 
                className="switch-btn"
                onClick={() => setIsLogin(!isLogin)}
              >
                {isLogin ? 'Criar conta' : 'Fazer login'}
              </button>
            </p>
          </div>

          <div className="login-help">
            <p>Precisa de ajuda imediata?</p>
            <p><strong>CVV: 188</strong> (24h, gratuito)</p>
          </div>
        </div>

        <div className="login-info">
          <h3>Bem-vindo ao Mente Saudável</h3>
          <p>
            Nossa plataforma oferece apoio psicológico especializado para pessoas que enfrentam vícios e depressão.
          </p>
          <ul>
            <li>Terapia individual e em grupo</li>
            <li>Atendimento online e presencial</li>
            <li>Recursos educativos gratuitos</li>
            <li>Apoio familiar</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Login;