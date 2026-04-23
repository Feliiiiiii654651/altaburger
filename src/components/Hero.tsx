import React from 'react';
import { ArrowDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Image with Dark Overlay */}
      <div 
        className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=2565&auto=format&fit=crop')] bg-cover bg-center"
      >
        <div className="absolute inset-0 bg-gradient-to-t from-alta-dark via-alta-black/70 to-black/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-16">
        <div className="mb-6 inline-block animate-pulse">
            <span className="bg-alta-red text-white font-bold py-1 px-3 rounded uppercase text-sm tracking-wider shadow-lg shadow-alta-red/40">
                Nuevo Local
            </span>
        </div>
        <h1 className="font-display text-6xl md:text-9xl text-white mb-4 drop-shadow-2xl leading-none">
          ALTA <span className="text-transparent bg-clip-text bg-gradient-to-b from-alta-orange to-red-600">BURGUER</span>
        </h1>
        <p className="font-heading text-xl md:text-3xl text-gray-200 uppercase tracking-widest mb-10 drop-shadow-lg">
          <span className="text-alta-orange">•</span> Fuego Real
        </p>
        
        <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
            <a href="#menu" className="bg-alta-orange text-black font-heading text-xl px-8 py-4 rounded hover:bg-white transition-all duration-300 shadow-[0_0_20px_rgba(255,161,0,0.4)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] transform hover:-translate-y-1">
                VER LA CARTA
            </a>
            <a href="#order" className="border-2 border-white text-white font-heading text-xl px-8 py-4 rounded hover:bg-alta-red hover:border-alta-red transition-all duration-300 backdrop-blur-sm">
                PEDIR AHORA
            </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-white/50">
        <ArrowDown className="w-8 h-8" />
      </div>
    </div>
  );
};

export default Hero;
