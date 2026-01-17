
import React from 'react';
import { Snowflake } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white py-12 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2">
          <Snowflake className="w-6 h-6 text-blue-600" />
          <span className="text-xl font-bold tracking-tight text-blue-900">
            LR<span className="text-blue-600"> REFRIGERACAO</span>
          </span>
        </div>
        <p className="text-slate-500 text-sm">
          © {new Date().getFullYear()} LR Refrigeração. Todos os direitos reservados.
        </p>
        <div className="flex gap-6 text-slate-400 text-sm">
          <a href="#" className="hover:text-blue-600">Privacidade</a>
          <a href="#" className="hover:text-blue-600">Termos</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
