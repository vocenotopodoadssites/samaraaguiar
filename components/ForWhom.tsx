
import React from 'react';
import { Baby, Utensils, Brain, HeartPulse } from 'lucide-react';

const ForWhom: React.FC = () => {
  const categories = [
    {
      title: 'Introdução alimentar',
      description: 'Orientação completa para o início dessa fase tão importante do bebê.',
      icon: <Baby className="w-8 h-8 text-blue-400" />,
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Dificuldades e seletividade',
      description: 'Estratégias lúdicas e científicas para crianças com recusa alimentar.',
      icon: <Utensils className="w-8 h-8 text-lime-500" />,
      bgColor: 'bg-lime-50'
    },
    {
      title: 'Crianças com TEA',
      description: 'Atendimento especializado respeitando as particularidades sensoriais.',
      icon: <Brain className="w-8 h-8 text-purple-400" />,
      bgColor: 'bg-purple-50'
    },
    {
      title: 'Apoio nutricional materno',
      description: 'Cuidado completo para a saúde da mãe no pré e pós-parto.',
      icon: <HeartPulse className="w-8 h-8 text-pink-400" />,
      bgColor: 'bg-pink-50'
    }
  ];

  return (
    <section className="py-24 bg-white" id="para-quem">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Para quem é o atendimento?</h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            “Cada criança é única, e a alimentação precisa respeitar seu tempo, suas necessidades e sua história.”
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((cat, idx) => (
            <div 
              key={idx} 
              className="p-8 rounded-3xl bg-white border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className={`w-16 h-16 ${cat.bgColor} rounded-2xl flex items-center justify-center mb-6`}>
                {cat.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">{cat.title}</h3>
              <p className="text-gray-500 leading-relaxed">
                {cat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ForWhom;
