
import React from 'react';
import { GALLERY_IMAGES } from '../constants';
import { Camera, Wand2 } from 'lucide-react';

const ProductShowcase: React.FC = () => {
  return (
    <div className="bg-neutral-900 py-24 relative overflow-hidden" id="gallery">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-50"></div>
        
        <div className="max-w-7xl mx-auto px-4 relative z-10">
            <div className="text-center mb-16">
                <div className="flex justify-center mb-4">
                    <div className="bg-alta-red p-3 rounded-full shadow-lg shadow-alta-red/20">
                        <Camera className="w-8 h-8 text-white" />
                    </div>
                </div>
                <h2 className="text-4xl md:text-6xl font-display text-white uppercase tracking-wider mb-4">
                    Galería del <span className="text-alta-orange">Sabor</span>
                </h2>
                <p className="text-gray-400 font-heading text-xl uppercase tracking-widest">
                    Lo que ves es lo que comés
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[200px] md:auto-rows-[300px]">
                {GALLERY_IMAGES.map((img, idx) => (
                    <div 
                        key={idx} 
                        className={`relative group overflow-hidden rounded-2xl border-2 border-white/5 hover:border-alta-orange transition-all duration-300 shadow-2xl ${img.span}`}
                    >
                        <img 
                            src={img.src} 
                            alt={img.alt} 
                            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                            <span className="text-white font-heading text-xl uppercase tracking-wider translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                {img.alt}
                            </span>
                        </div>
                    </div>
                ))}
                
                {/* Custom CTA Card */}
                <div className="relative group overflow-hidden rounded-2xl border-2 border-purple-500/30 bg-purple-900/20 md:col-span-1 md:row-span-1 flex flex-col items-center justify-center p-6 text-center hover:border-purple-400 transition-all">
                    <Wand2 className="w-12 h-12 text-purple-400 mb-4 animate-pulse" />
                    <h4 className="text-white font-display text-xl uppercase mb-2">¿Querés algo único?</h4>
                    <p className="text-purple-200/60 text-xs mb-4">Probá nuestro armador de pizzas interactivas.</p>
                    <a href="#order" className="bg-purple-500 hover:bg-white text-black text-xs font-bold px-4 py-2 rounded-full transition-all">
                      ARMAR AHORA
                    </a>
                </div>
            </div>
        </div>
    </div>
  );
};

export default ProductShowcase;
