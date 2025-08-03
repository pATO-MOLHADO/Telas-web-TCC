import React, { useState } from 'react';
import './ChatSupport.css';

const ChatSupport = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: 'Olá! Como posso ajudar você hoje?', sender: 'bot' }
  ]);
  const [inputValue, setInputValue] = useState('');

  const quickResponses = [
    'Preciso de ajuda urgente',
    'Quero agendar uma consulta',
    'Informações sobre tratamentos',
    'Recursos gratuitos'
  ];

  const handleSendMessage = (message = inputValue) => {
    if (!message.trim()) return;

    setMessages(prev => [...prev, { text: message, sender: 'user' }]);
    setInputValue('');

    // Simular resposta automática
    setTimeout(() => {
      let botResponse = '';
      if (message.toLowerCase().includes('urgente') || message.toLowerCase().includes('ajuda')) {
        botResponse = 'Se você está em crise, ligue imediatamente para o CVV: 188 (24h, gratuito). Nossa equipe também está disponível para apoio.';
      } else if (message.toLowerCase().includes('consulta') || message.toLowerCase().includes('agendar')) {
        botResponse = 'Você pode agendar uma consulta através da nossa página de contato ou ligando para (11) 9999-9999.';
      } else if (message.toLowerCase().includes('tratamento')) {
        botResponse = 'Oferecemos terapia individual, grupos de apoio, atendimento online e programas especializados. Visite nossa página de serviços para mais detalhes.';
      } else if (message.toLowerCase().includes('recursos')) {
        botResponse = 'Temos diversos recursos gratuitos disponíveis, incluindo exercícios de respiração e técnicas de mindfulness. Confira nossa página de recursos!';
      } else {
        botResponse = 'Obrigado pela sua mensagem. Um de nossos especialistas entrará em contato em breve. Para emergências, ligue 188.';
      }
      
      setMessages(prev => [...prev, { text: botResponse, sender: 'bot' }]);
    }, 1000);
  };

  return (
    <div className={`chat-support ${isOpen ? 'open' : ''}`}>
      <div className="chat-toggle" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? '✕' : '💬'}
      </div>
      
      {isOpen && (
        <div className="chat-window">
          <div className="chat-header">
            <h4>Suporte Online</h4>
            <p>Estamos aqui para ajudar</p>
          </div>
          
          <div className="chat-messages">
            {messages.map((message, index) => (
              <div key={index} className={`message ${message.sender}`}>
                <div className="message-content">
                  {message.text}
                </div>
              </div>
            ))}
          </div>
          
          <div className="quick-responses">
            {quickResponses.map((response, index) => (
              <button 
                key={index} 
                className="quick-response"
                onClick={() => handleSendMessage(response)}
              >
                {response}
              </button>
            ))}
          </div>
          
          <div className="chat-input">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Digite sua mensagem..."
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            />
            <button onClick={() => handleSendMessage()}>Enviar</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatSupport;