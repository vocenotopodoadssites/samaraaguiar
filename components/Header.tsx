
import React, { useState } from 'react';
import { Menu, X, Heart } from 'lucide-react';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { label: 'Início', href: '#' },
    { label: 'Sobre', href: '#sobre' },
    { label: 'Serviços', href: '#servicos' },
    { label: 'Como Funciona', href: '#processo' },
    { label: 'Diferenciais', href: '#diferenciais' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-lime-100 rounded-full flex items-center justify-center">
              <Heart className="w-6 h-6 text-lime-600" />
            </div>
            <div>
              <span className="text-xl font-bold text-gray-800 block leading-tight">Samara Aguiar</span>
              <span className="text-xs text-lime-600 font-medium uppercase tracking-wider">Nutri Materno & Infantil</span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            {menuItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-gray-600 hover:text-lime-600 transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contato"
              className="px-5 py-2.5 rounded-full btn-primary text-sm font-semibold"
            >
              Agendar Consulta
            </a>
          </nav>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-gray-600 hover:text-lime-600"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 px-4 pt-2 pb-6 space-y-2 animate-in slide-in-from-top duration-300">
          {menuItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="block px-3 py-3 text-base font-medium text-gray-600 hover:text-lime-600 border-b border-gray-50 last:border-0"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-4">
            <a
              href="#contato"
              className="block w-full text-center px-5 py-3 rounded-xl btn-primary text-base font-semibold"
            >
              Agendar Atendimento
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
