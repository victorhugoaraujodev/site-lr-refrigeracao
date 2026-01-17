
import React from 'react';
import { Instagram, MessageCircle } from 'lucide-react';

const FloatingButtons: React.FC = () => {
  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-[100]">
      
      {/* WhatsApp Button */}
      <a 
        href="https://wa.me/5562994459005?text=Ol%C3%A1%2C%20vim%20do%20site%21%20Gostaria%20de%20um%20or%C3%A7amento." 
        target="_blank" 
        rel="noopener noreferrer"
        className="w-14 h-14 bg-green-500 text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform relative"
        aria-label="WhatsApp"
      >
        <MessageCircle size={28} />
        <span className="absolute -top-1 -right-1 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500 border border-white"></span>
        </span>
      </a>
      
      {/* Instagram Button */}
      <a 
        href="https://ig.me/m/lr_refrigeracao1" 
        target="_blank" 
        rel="noopener noreferrer"
        className="w-14 h-14 bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
        aria-label="Instagram"
      >
        <Instagram size={28} />
      </a>
    </div>
  );
};

export default FloatingButtons;
