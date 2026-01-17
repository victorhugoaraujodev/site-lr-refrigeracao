
import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import History from './components/History';
import Services from './components/Services';
import Clients from './components/Clients';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingButtons from './components/FloatingButtons';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header />
      <main>
        <div id="inicio">
          <Hero />
        </div>
        <div id="historia">
          <History />
        </div>
        <div id="servicos">
          <Services />
        </div>
        <div id="clientes">
          <Clients />
        </div>
        <div id="contato">
          <Contact />
        </div>
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
};

export default App;
