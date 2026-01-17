
import React from 'react';

const History: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&q=80&w=800" 
                alt="História da Empresa 1" 
                className="rounded-2xl shadow-lg w-full h-64 object-cover"
              />
              <img 
                src="https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=800" 
                alt="História da Empresa 2" 
                className="rounded-2xl shadow-lg w-full h-64 object-cover mt-8"
              />
            </div>
          </div>
          
          <div className="order-1 lg:order-2">
            <h2 className="text-3xl font-bold text-blue-950 mb-6">Nossa História</h2>
            <div className="flex items-center gap-4 mb-8">
              <div className="flex items-center justify-center w-20 h-20 rounded-full bg-blue-600 text-white shrink-0">
                <span className="text-3xl font-bold">10</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-blue-900">Anos de Experiência</h3>
                <p className="text-slate-500">Construindo confiança e excelência</p>
              </div>
            </div>
            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              A LR Refrigeração iniciou sua jornada com um propósito claro: levar soluções de refrigeração eficientes para o mercado industrial. Ao longo desta década, nos especializamos no coração do frio industrial.
            </p>
            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              Desde os primeiros projetos, priorizamos a qualidade técnica e o atendimento personalizado. Hoje, somos referência em montagem de câmaras frias, unindo tradição e as mais novas tecnologias do setor.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default History;
