
import React from 'react';
import { UserCheck, BookOpen, ShieldCheck, Heart, MessageCircle } from 'lucide-react';

const Differentials: React.FC = () => {
  const diffs = [
    { icon: <UserCheck />, title: 'Atendimento humanizado', desc: 'O paciente não é um número, é uma história.' },
    { icon: <BookOpen />, title: 'Baseado em evidências', desc: 'Ciência atualizada para garantir os melhores resultados.' },
    { icon: <Heart />, title: 'Foco no vínculo', desc: 'A alimentação como prazer e conexão familiar.' },
    { icon: <ShieldCheck />, title: 'Experiência com TEA', desc: 'Manejo especializado de seletividade sensorial.' },
    { icon: <MessageCircle />, title: 'Comunicação Clara', desc: 'Linguagem simples e direta para apoiar os pais.' }
  ];

  return (
    <section className="py-24 bg-white" id="diferenciais">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 items-center">
          <div className="lg:col-span-1">
            <h2 className="text-4xl font-bold text-gray-900 mb-6 leading-tight">Por que escolher o nosso cuidado?</h2>
            <p className="text-lg text-gray-600 font-light mb-8">
              Buscamos ir além da prescrição dietética. Queremos construir autonomia e saúde para a vida toda.
            </p>
            <div className="p-6 bg-lime-50 rounded-3xl border border-lime-100">
              <p className="text-sm font-medium text-lime-800 italic">
                "Nossa abordagem integra o desenvolvimento infantil com a ciência da nutrição de forma leve e acolhedora."
              </p>
            </div>
          </div>

          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {diffs.map((diff, idx) => (
              <div key={idx} className="p-8 rounded-3xl bg-pastel-blue/50 border border-blue-50 hover:bg-white hover:shadow-xl transition-all duration-300">
                <div className="text-blue-500 mb-4 scale-125 origin-left">
                  {diff.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">{diff.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{diff.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Differentials;
