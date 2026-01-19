
import React from 'react';
import { ArrowRight } from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      title: 'Introdução Alimentar',
      desc: 'Apoio desde os primeiros alimentos, respeitando o desenvolvimento e as necessidades do bebê.',
      tags: ['6 meses+', 'BLW', 'Participativa'],
      color: 'bg-blue-50',
      textColor: 'text-blue-700'
    },
    {
      title: 'Dificuldades & Seletividade',
      desc: 'Trabalho terapêutico para ampliar o repertório alimentar da criança, com estratégias baseadas em evidências.',
      tags: ['Recusa', 'Sensorial', 'Lúdico'],
      color: 'bg-lime-50',
      textColor: 'text-lime-700'
    },
    {
      title: 'Atendimento TEA',
      desc: 'Acompanhamento individualizado, respeitando as particularidades sensoriais e comportamentais.',
      tags: ['Especializado', 'Sensibilidade', 'Cuidado'],
      color: 'bg-purple-50',
      textColor: 'text-purple-700'
    },
    {
      title: 'Nutrição Materna',
      desc: 'Cuidado nutricional para a mãe em diferentes fases: tentantes, gestantes e lactantes.',
      tags: ['Gestação', 'Pós-parto', 'Saúde'],
      color: 'bg-pink-50',
      textColor: 'text-pink-700'
    }
  ];

  return (
    <section className="py-24 bg-white" id="servicos">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Nossos Serviços</h2>
            <p className="text-lg text-gray-600 font-light">Abordagens personalizadas para cada fase da infância e maternidade.</p>
          </div>
          <a href="#contato" className="inline-flex items-center gap-2 text-lime-600 font-bold hover:gap-3 transition-all">
            Ver todos os detalhes <ArrowRight size={20} />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, idx) => (
            <div key={idx} className={`group p-10 rounded-[2.5rem] ${service.color} border border-transparent hover:border-white hover:shadow-xl transition-all duration-300 relative overflow-hidden`}>
              <div className="relative z-10">
                <div className="flex flex-wrap gap-2 mb-6">
                  {service.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 rounded-full bg-white/70 text-[10px] font-bold uppercase tracking-wider text-gray-500 border border-white/50">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className={`text-2xl font-bold mb-4 ${service.textColor}`}>{service.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-8 max-w-sm">
                  {service.desc}
                </p>
                <button className={`flex items-center gap-2 font-bold ${service.textColor}`}>
                  Saber mais <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
              {/* Background abstract shape */}
              <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-48 h-48 rounded-full bg-white opacity-40 blur-3xl" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
