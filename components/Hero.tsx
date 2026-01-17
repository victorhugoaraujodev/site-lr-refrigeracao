
import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&q=80&w=2000" 
          alt="Câmara Fria Industrial" 
          className="w-full h-full object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white via-white/80 to-blue-50"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="inline-block py-1 px-3 mb-6 text-sm font-semibold text-blue-700 bg-blue-100 rounded-full">
          Soluções Térmicas de Alta Performance
        </span>
        <h1 className="text-4xl md:text-6xl font-extrabold text-blue-950 mb-6 tracking-tight">
          Instalação e Manutenção de <br />
          <span className="text-blue-600">Câmaras Frias</span>
        </h1>
        <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto mb-10">
          Garantindo a preservação dos seus produtos com tecnologia de ponta e eficiência energética. O melhor da refrigeração industrial para o seu negócio.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a 
            href="#contato" 
            className="px-8 py-4 bg-blue-600 text-white rounded-xl font-bold text-lg hover:bg-blue-700 transition-all transform hover:scale-105 shadow-lg shadow-blue-200 flex items-center justify-center gap-2"
          >
            Fazer Orçamento <ArrowRight size={20} />
          </a>
          <a 
            href="#servicos" 
            className="px-8 py-4 bg-white text-blue-600 border-2 border-blue-100 rounded-xl font-bold text-lg hover:border-blue-200 transition-all flex items-center justify-center"
          >
            Ver Serviços
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
