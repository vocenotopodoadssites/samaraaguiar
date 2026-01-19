
import React, { useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ForWhom from './components/ForWhom';
import About from './components/About';
import Services from './components/Services';
import Process from './components/Process';
import Differentials from './components/Differentials';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

const App: React.FC = () => {
  useEffect(() => {
    // Basic reveal animation logic using Intersection Observer could be added here
    // for a more polished experience.
  }, []);

  return (
    <div className="min-h-screen bg-white selection:bg-lime-100 selection:text-lime-900">
      <Header />
      <main>
        <Hero />
        <ForWhom />
        <About />
        <Services />
        <Process />
        <Differentials />
        <FinalCTA />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
};

export default App;
