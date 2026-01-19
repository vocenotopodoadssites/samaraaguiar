
import React from 'react';
import { CheckCircle2, Star, Sparkles } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-pastel-beige">
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[600px] h-[600px] bg-lime-50 rounded-full blur-3xl opacity-50 pointer-events-none" />
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-[400px] h-[400px] bg-pink-50 rounded-full blur-3xl opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-lime-100 text-lime-700 text-sm font-medium shadow-sm">
              <Sparkles className="w-4 h-4" />
              <span>Nutrição com amor e ciência</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-[1.15]">
              Nutrição infantil com <span className="text-lime-600">acolhimento</span>, ciência e cuidado.
            </h1>

            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light">
              Acompanhamento nutricional materno e infantil, com foco em introdução alimentar, seletividade e atendimento especializado para crianças com TEA.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a href="#contato" className="w-full sm:w-auto px-8 py-4 rounded-full btn-primary text-lg font-bold">
                Agendar Atendimento
              </a>
              <a href="#servicos" className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-gray-700 border border-gray-200 hover:border-lime-200 transition-all text-lg font-medium">
                Conhecer Serviços
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              {[
                'Atendimento humanizado',
                'Terapia baseada em evidências',
                'Especialização em TEA'
              ].map((text) => (
                <div key={text} className="flex items-center gap-2 justify-center lg:justify-start">
                  <CheckCircle2 className="w-5 h-5 text-lime-500" />
                  <span className="text-sm font-medium text-gray-600">{text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative group">
            <div className="absolute -inset-4 bg-lime-100 rounded-3xl blur-2xl opacity-20 group-hover:opacity-30 transition-opacity" />
            <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl bg-white border-8 border-white">
              <img 
                src="https://images.unsplash.com/photo-1544126592-807daa2b565b?auto=format&fit=crop&q=80&w=800" 
                alt="Nutrição Infantil" 
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-sm p-4 rounded-2xl border border-white/50 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-lime-500 flex items-center justify-center text-white">
                    <Star className="w-5 h-5 fill-current" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-800">Referência em TEA</p>
                    <p className="text-xs text-gray-500">Atendimento especializado e empático</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
