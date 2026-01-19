
import React from 'react';

const Process: React.FC = () => {
  const steps = [
    { number: '01', title: 'Avaliação Inicial', desc: 'Entendimento profundo do histórico de saúde e alimentar da criança.' },
    { number: '02', title: 'Escuta Ativa', desc: 'Espaço para a família expressar suas dúvidas, medos e expectativas.' },
    { number: '03', title: 'Plano Individual', desc: 'Criação de estratégias práticas e personalizadas para a rotina familiar.' },
    { number: '04', title: 'Acompanhamento', desc: 'Suporte contínuo para ajustes e celebração de cada conquista.' }
  ];

  return (
    <section className="py-24 bg-pastel-beige" id="processo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Como funciona o atendimento?</h2>
          <p className="text-lg text-gray-600 font-light">
            “Tudo é feito com respeito, empatia e base científica.”
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {steps.map((step, idx) => (
            <div key={idx} className="relative">
              {idx < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-full w-full h-[1px] bg-lime-200 z-0" />
              )}
              <div className="relative z-10 flex flex-col items-center lg:items-start text-center lg:text-left">
                <div className="w-16 h-16 bg-white border-2 border-lime-100 rounded-full flex items-center justify-center text-xl font-bold text-lime-600 mb-6 shadow-sm">
                  {step.number}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">{step.title}</h3>
                <p className="text-gray-500 leading-relaxed text-sm">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
