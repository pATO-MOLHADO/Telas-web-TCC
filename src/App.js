import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ChatSupport from './components/ChatSupport';
import Home from './pages/Home';
import Sobre from './pages/Sobre';
import Servicos from './pages/Servicos';
import Recursos from './pages/Recursos';
import Contato from './pages/Contato';
import Login from './pages/Login';
import './styles/global.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/*" element={
            <>
              <Header />
              <main>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/sobre" element={<Sobre />} />
                  <Route path="/servicos" element={<Servicos />} />
                  <Route path="/recursos" element={<Recursos />} />
                  <Route path="/contato" element={<Contato />} />
                </Routes>
              </main>
              <Footer />
              <ChatSupport />
            </>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;