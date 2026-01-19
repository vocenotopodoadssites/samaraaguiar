
import React from 'react';
import { MessageCircle } from 'lucide-react';

const FloatingWhatsApp: React.FC = () => {
  return (
    <a
      href="https://wa.me/5500000000000"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-[60] group"
    >
      <div className="absolute -inset-2 bg-green-400 rounded-full blur opacity-40 group-hover:opacity-60 transition duration-300" />
      <div className="relative flex items-center gap-3 bg-green-500 text-white px-4 py-3 rounded-full shadow-2xl hover:bg-green-600 transition-all duration-300 active:scale-95">
        <MessageCircle size={28} />
        <span className="hidden md:inline font-bold text-sm tracking-wide">Agendar agora</span>
      </div>
    </a>
  );
};

export default FloatingWhatsApp;
