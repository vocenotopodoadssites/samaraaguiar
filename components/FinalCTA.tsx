
import React from 'react';

const FinalCTA: React.FC = () => {
  return (
    <section className="py-24" id="contato">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-[3rem] overflow-hidden bg-lime-600 py-16 px-8 md:px-20 text-center">
          {/* Background decoration */}
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[400px] h-[400px] bg-white/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-[300px] h-[300px] bg-lime-400/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Seu filho merece uma relação leve e saudável com a alimentação.
            </h2>
            <p className="text-xl text-lime-50 mb-10 font-light">
              Agende uma consulta e comece hoje um acompanhamento nutricional respeitoso e acolhedor.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a 
                href="https://wa.me/5500000000000" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-10 py-5 rounded-full bg-white text-lime-700 text-lg font-bold hover:bg-lime-50 transition-colors shadow-lg"
              >
                Falar com a Nutricionista
              </a>
              <span className="text-lime-100 text-sm font-medium">Atendimento online e presencial</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
