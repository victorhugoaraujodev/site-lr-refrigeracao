
import React from 'react';
import { Settings, PenTool as Tool, ThermometerSnowflake } from 'lucide-react';

const Services: React.FC = () => {
  return (
    <section className="py-20 bg-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold text-blue-950 mb-12">Nossos Serviços Especializados</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Service 1 */}
          <div className="bg-white p-10 rounded-3xl shadow-sm border border-blue-100 hover:shadow-xl transition-all group">
            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:bg-blue-600 group-hover:text-white transition-colors">
              <Settings size={32} />
            </div>
            <h3 className="text-2xl font-bold text-blue-900 mb-4">Instalação de Câmaras Frias</h3>
            <p className="text-slate-600 leading-relaxed">
              Projetos sob medida para o seu espaço. Utilizamos painéis isotérmicos de alta densidade e sistemas de refrigeração dimensionados para a sua necessidade específica.
            </p>
          </div>

          {/* Service 2 */}
          <div className="bg-white p-10 rounded-3xl shadow-sm border border-blue-100 hover:shadow-xl transition-all group">
            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:bg-blue-600 group-hover:text-white transition-colors">
              <Tool size={32} />
            </div>
            <h3 className="text-2xl font-bold text-blue-900 mb-4">Manutenção Preventiva e Corretiva</h3>
            <p className="text-slate-600 leading-relaxed">
              Assistência técnica rápida para evitar perdas de estoque. Manutenções periódicas que garantem a vida útil do seu equipamento e reduzem o consumo de energia.
            </p>
          </div>
        </div>

        <div className="mt-16 p-8 bg-blue-900 text-white rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6 max-w-5xl mx-auto">
          <div className="flex items-center gap-4">
            <ThermometerSnowflake size={40} className="text-blue-300" />
            <div className="text-left">
              <h4 className="text-xl font-bold">Precisa de uma solução rápida?</h4>
              <p className="text-blue-200">Atendimento especializado em refrigeração industrial.</p>
            </div>
          </div>
          <a href="#contato" className="px-8 py-3 bg-white text-blue-900 rounded-xl font-bold hover:bg-blue-50 transition-colors whitespace-nowrap">
            Solicitar Visita Técnica
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
