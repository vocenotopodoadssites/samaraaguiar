
import React from 'react';
import { Instagram, Mail, Phone, MapPin, Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-50 pt-20 pb-10 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-lime-100 rounded-full flex items-center justify-center">
                <Heart className="w-5 h-5 text-lime-600" />
              </div>
              <span className="text-lg font-bold text-gray-800">Nutri Materno & Infantil</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              Cuidado nutricional especializado com base em evidências e muito amor. Apoiando famílias na jornada alimentar.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-400 hover:text-lime-600 hover:border-lime-100 transition-all">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-6">Links Rápidos</h4>
            <ul className="space-y-4">
              <li><a href="#sobre" className="text-sm text-gray-500 hover:text-lime-600 transition-colors">Sobre Samara</a></li>
              <li><a href="#servicos" className="text-sm text-gray-500 hover:text-lime-600 transition-colors">Serviços</a></li>
              <li><a href="#processo" className="text-sm text-gray-500 hover:text-lime-600 transition-colors">Como funciona</a></li>
              <li><a href="#contato" className="text-sm text-gray-500 hover:text-lime-600 transition-colors">Agendar consulta</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-6">Contato</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-sm text-gray-500">
                <Phone size={16} className="text-lime-500" />
                <span>(00) 00000-0000</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-500">
                <Mail size={16} className="text-lime-500" />
                <span>contato@nutrimaternoinfantil.com.br</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-500">
                <MapPin size={16} className="text-lime-500" />
                <span>Atendimento Online / Presencial</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-6">Registro Profissional</h4>
            <p className="text-sm text-gray-500 mb-4">
              Samara Aguiar<br />
              Nutricionista Materno Infantil<br />
              CRN-X: 00000
            </p>
            <div className="p-4 bg-white rounded-2xl border border-gray-200 text-[10px] text-gray-400 leading-relaxed">
              AVISO: As informações contidas neste site têm caráter meramente informativo e educacional, não substituindo a consulta com profissional de saúde.
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-400">
          <p>© 2024 Nutri Materno & Infantil - Todos os direitos reservados.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-gray-600">Privacidade</a>
            <a href="#" className="hover:text-gray-600">Termos de Uso</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
