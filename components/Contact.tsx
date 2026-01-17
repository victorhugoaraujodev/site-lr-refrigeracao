import React from 'react';
import { Mail, Phone, Instagram, Send } from 'lucide-react';

const Contact: React.FC = () => {

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;

    const nome = (form.elements.namedItem("nome") as HTMLInputElement).value;
    const whatsapp = (form.elements.namedItem("whatsapp") as HTMLInputElement).value;
    const servico = (form.elements.namedItem("servico") as HTMLSelectElement).value;
    const mensagem = (form.elements.namedItem("mensagem") as HTMLTextAreaElement).value;

    const texto = `
Olá, vim do site! Gostaria de um orçamento.

Nome: ${nome}
WhatsApp: ${whatsapp}
Serviço: ${servico}
Mensagem: ${mensagem}
    `;

    const phone = "5562994459005";
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(texto)}`;

    window.open(url, "_blank");
  };

  return (
    <section className="py-20 bg-slate-900 text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600 rounded-full blur-[120px] opacity-20 translate-x-1/2 -translate-y-1/2"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

          {/* Informações de Contato */}
          <div>
            <h2 className="text-4xl font-bold mb-6">Entre em Contato</h2>
            <p className="text-blue-100 text-lg mb-10 max-w-md">
              Estamos prontos para atender seu projeto. Fale conosco através de nossos canais oficiais ou preencha o formulário para um orçamento detalhado.
            </p>
            
            <div className="space-y-6 mb-12">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                  <Instagram className="text-blue-400" />
                </div>
                <div>
                  <p className="text-slate-400 text-sm">Instagram</p>
                  <a 
                    href="https://ig.me/m/lr_refrigeracao1"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium hover:text-blue-400 transition-colors"
                  >
                    @lr_refrigeracao1
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                  <Phone className="text-blue-400" />
                </div>
                <div>
                  <p className="text-slate-400 text-sm">WhatsApp</p>
                  <a 
                    href="https://wa.me/5562994459005"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium hover:text-blue-400 transition-colors"
                  >
                    (62) 99445-9005
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center">
                  <Mail className="text-blue-400" />
                </div>
                <div>
                  <p className="text-slate-400 text-sm">E-mail</p>
                  <a 
                    href="mailto:genesisrefri@gmail.com"
                    className="font-medium hover:text-blue-400 transition-colors"
                  >
                    genesisrefri@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Formulário */}
          <div className="bg-white rounded-3xl p-8 lg:p-10 shadow-2xl text-slate-900">
            <h3 className="text-2xl font-bold mb-6 text-blue-900">Peça um Orçamento</h3>

            <form onSubmit={handleSubmit} className="space-y-4">

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Seu Nome
                </label>
                <input 
                  type="text"
                  name="nome"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="Ex: João Silva"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Seu WhatsApp
                </label>
                <input 
                  type="tel"
                  name="whatsapp"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="(00) 00000-0000"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Qual o serviço?
                </label>
                <select 
                  name="servico"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none bg-white"
                >
                  <option>Instalação de Câmara Fria</option>
                  <option>Manutenção Preventiva</option>
                  <option>Manutenção Corretiva</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Mensagem
                </label>
                <textarea 
                  name="mensagem"
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                  placeholder="Descreva brevemente sua necessidade..."
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold text-lg hover:bg-blue-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-100"
              >
                Enviar Solicitação <Send size={20} />
              </button>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
