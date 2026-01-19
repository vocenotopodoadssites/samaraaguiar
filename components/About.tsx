
import React from 'react';
import { Award, GraduationCap, Microscope, HeartHandshake } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section className="py-24 bg-pastel-green overflow-hidden" id="sobre">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative order-2 lg:order-1">
            <div className="absolute -top-12 -left-12 w-48 h-48 bg-lime-200 rounded-full blur-3xl opacity-30" />
            <img 
              src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=800" 
              alt="Samara Aguiar" 
              className="rounded-[3rem] shadow-2xl relative z-10 w-full object-cover aspect-[4/5]"
            />
            <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-white p-6 rounded-3xl shadow-xl z-20 hidden md:block border border-lime-50">
              <div className="flex flex-col items-center text-center">
                <p className="text-3xl font-bold text-lime-600">7+</p>
                <p className="text-xs font-semibold text-gray-500 uppercase">Anos de Experiência</p>
              </div>
            </div>
          </div>

          <div className="space-y-8 order-1 lg:order-2">
            <div>
              <h2 className="text-sm font-bold text-lime-600 uppercase tracking-widest mb-4">Quem vai cuidar do seu filho</h2>
              <h3 className="text-4xl font-bold text-gray-900 mb-6">Samara Aguiar</h3>
              <p className="text-lg text-gray-600 leading-relaxed mb-6 font-light">
                Olá! Sou fundadora da Nutri Materno & Infantil. Minha missão é transformar a relação das famílias com a comida através de um olhar sensível, técnico e profundamente humano.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed font-light">
                Acredito que a nutrição vai muito além dos nutrientes; ela envolve vínculo, cultura e desenvolvimento. Meu trabalho é oferecer segurança para que mães e pais possam nutrir seus filhos com tranquilidade e base científica.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { icon: <GraduationCap className="w-5 h-5 text-lime-600" />, text: 'Formada em Nutrição' },
                { icon: <Award className="w-5 h-5 text-lime-600" />, text: 'Especialista em Nutrição Infantil' },
                { icon: <Microscope className="w-5 h-5 text-lime-600" />, text: 'Terapia Alimentar Baseada em Evidências' },
                { icon: <HeartHandshake className="w-5 h-5 text-lime-600" />, text: 'Experiência com TEA' }
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 p-4 bg-white/50 rounded-2xl border border-white">
                  {item.icon}
                  <span className="text-sm font-medium text-gray-700">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
