import React, { useState } from 'react';
import { MENU_ITEMS } from '../constants';
import { Category } from '../types';
import { Flame, HandPlatter, ArrowRight, X } from 'lucide-react';



const MenuBook: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleBook = () => setIsOpen(!isOpen);

  // Group items by category
  const categories = Object.values(Category);

  return (
    <div className="relative w-full py-12 md:py-24 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-fixed bg-neutral-900 flex justify-center items-center overflow-hidden min-h-[600px] md:min-h-[900px]" id="menu">
      
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-gradient-to-b from-alta-black via-transparent to-alta-black opacity-90 pointer-events-none"></div>

      <div className="relative z-10 flex flex-col items-center w-full px-4">
        <h2 className="text-4xl md:text-6xl font-display text-alta-orange mb-8 uppercase tracking-widest drop-shadow-md text-center">
          Nuestra Carta
        </h2>
        
        {!isOpen && (
            <button 
                onClick={toggleBook}
                className="text-white/70 mb-4 animate-bounce flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-colors"
            >
                <HandPlatter className="w-5 h-5 text-alta-orange" /> 
                <span className="uppercase font-heading text-sm tracking-widest">Ver Carta</span>
            </button>
        )}

        {/* 
            BOOK CONTAINER
            Desktop: Uses perspective for 3D effect. shifts to right when open to center the spread.
            Mobile: No perspective needed for the stack effect.
        */}
        <div 
            className={`
                relative 
                w-[320px] h-[550px] 
                md:w-[600px] md:h-[700px] 
                mx-auto 
                transition-transform duration-700 ease-in-out
                ${isOpen ? 'md:translate-x-[25%]' : ''}
                md:[perspective:1500px]
            `}
        >
          
          {/* 
             BOOK WRAPPER 
             Desktop: Preserves 3D transform style for children.
             Mobile: Standard relative container.
          */}
          <div className={`relative w-full h-full duration-1000 md:[transform-style:preserve-3d]`}>
            
            {/* 
               FRONT COVER & INSIDE LEFT
               Desktop: Rotates 180 degrees to reveal inside.
               Mobile: Fades out completely and disables pointer events to reveal the Content Page underneath.
            */}
            <div 
              onClick={toggleBook}
              className={`
                absolute inset-0 w-full h-full 
                duration-1000 ease-in-out cursor-pointer 
                md:[transform-style:preserve-3d] md:origin-left
                ${isOpen 
                    ? 'opacity-0 pointer-events-none z-0 md:opacity-100 md:pointer-events-auto md:[transform:rotateY(-180deg)]' 
                    : 'opacity-100 z-20'
                }
              `}
            >
                {/* Front Face Visuals (Cover) */}
                <div className="absolute inset-0 [backface-visibility:hidden] bg-gradient-to-br from-neutral-800 to-black border-4 border-alta-orange rounded-r-lg shadow-2xl flex flex-col items-center justify-center p-6 md:p-8 md:border-l-[12px] md:border-l-neutral-900 border-l-[4px] border-l-alta-orange">
                    <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/leather.png')]"></div>
                    <div className="border-4 border-double border-alta-orange/50 p-6 md:p-12 w-full h-full flex flex-col items-center justify-center rounded bg-black/40 backdrop-blur-sm">
                        <Flame className="w-16 h-16 md:w-24 md:h-24 text-alta-red mb-6 animate-pulse" />
                        <h1 className="text-4xl md:text-7xl font-display text-white mb-2 text-center leading-tight">ALTA<br/><span className="text-alta-orange">BURGER</span></h1>
                        <div className="h-1 w-16 md:w-24 bg-alta-red my-4"></div>
                        <span className="text-xl md:text-2xl font-heading text-white uppercase tracking-[0.3em]">Carta</span>
                    </div>
                    {/* Interaction Hint */}
                    <div className="absolute bottom-6 right-6 text-alta-orange/50 group-hover:text-alta-orange transition-colors">
                        <ArrowRight className="w-6 h-6 md:w-8 md:h-8 animate-pulse" />
                    </div>
                </div>

                {/* Back Face (Inside Left Page - Branding) - Only visible in 3D mode on Desktop */}
                <div className="hidden md:flex absolute inset-0 [transform:rotateY(180deg)] [backface-visibility:hidden] bg-[#e8dac0] rounded-l-lg shadow-inner items-center justify-center overflow-hidden border-r-[12px] border-r-neutral-800">
                    <div className="opacity-10 bg-[url('https://www.transparenttextures.com/patterns/paper.png')] absolute inset-0"></div>
                    <div className="text-center p-8 opacity-60">
                         <div className="w-32 h-32 md:w-48 md:h-48 mx-auto bg-black rounded-full flex items-center justify-center mb-4">
                            <Flame className="w-16 h-16 md:w-24 md:h-24 text-alta-orange" />
                         </div>
                         <p className="font-heading text-neutral-800 text-xl uppercase">Calidad Premium</p>
                         <p className="font-display text-alta-red text-4xl mt-2">100% Fuego</p>
                    </div>
                </div>
            </div>

            {/* 
               CONTENT PAGE (Menu Items)
               Desktop: Sits "behind" the cover initially. Always visible in opacity terms, but revealed when cover flips.
               Mobile: Initially hidden (opacity-0, scale-95). When open, fades in, scales up, and takes z-index priority.
            */}
            <div 
                className={`
                    absolute inset-0 
                    bg-[#f4e4bc] rounded-r-lg shadow-xl overflow-hidden flex flex-col 
                    md:border-l-[12px] md:border-l-neutral-800
                    transition-all duration-700 ease-in-out
                    ${isOpen 
                        ? 'opacity-100 z-30 scale-100 md:z-auto' 
                        : 'opacity-0 z-0 scale-95 md:opacity-100 md:scale-100 md:z-auto'
                    }
                `}
            >
                {/* Paper Texture */}
                <div className="opacity-30 bg-[url('https://www.transparenttextures.com/patterns/paper.png')] absolute inset-0 pointer-events-none"></div>
                
                {/* Header inside menu */}
                <div className="bg-alta-black p-4 text-center z-10 border-b-4 border-alta-orange relative flex justify-between items-center sticky top-0 shadow-md">
                    <span className="w-8"></span> {/* Spacer */}
                    <h3 className="text-xl md:text-2xl font-display text-white uppercase">Menú</h3>
                    <button 
                        onClick={(e) => { e.stopPropagation(); toggleBook(); }}
                        className="text-alta-orange hover:text-white transition-colors bg-white/10 p-1 rounded-full"
                    >
                        <X className="w-6 h-6" />
                    </button>
                </div>

                {/* Scrollable Content */}
                <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-8 no-scrollbar relative z-10 scroll-smooth">
                    {categories.map((cat) => (
                        <div key={cat} className="mb-8">
                            <h4 className="text-2xl md:text-3xl font-heading text-alta-red border-b-2 border-black/10 pb-2 mb-4 uppercase sticky top-0 bg-[#f4e4bc]/95 backdrop-blur-sm py-2 z-10">{cat}</h4>
                            <div className="space-y-6">
                                {MENU_ITEMS.filter(item => item.category === cat).map(item => (
                                    <div key={item.id} className="flex gap-4 items-start group">
                                        <img 
                                            src={item.image} 
                                            alt={item.name} 
                                            className="w-16 h-16 md:w-20 md:h-20 object-cover rounded shadow-md border border-neutral-400 shrink-0"
                                        />
                                        <div className="flex-1">
                                            <div className="flex justify-between items-baseline border-b border-dotted border-neutral-400 pb-1 mb-1">
                                                <h5 className="font-bold font-heading text-lg md:text-xl text-neutral-900 flex items-center gap-1 leading-none">
                                                    {item.name}
                                                    {item.isSpicy && <Flame className="w-3 h-3 md:w-4 md:h-4 text-alta-red inline fill-alta-red" />}
                                                </h5>
                                                <span className="font-display text-lg text-neutral-800 ml-1">${item.price}</span>
                                            </div>
                                            <p className="text-sm md:text-base font-body text-neutral-600 leading-tight">{item.description}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                    
                    <div className="text-center mt-8 p-4 border-t-2 border-double border-neutral-400">
                        <p className="font-heading text-neutral-500 text-xs md:text-sm">Imágenes ilustrativas. Precios sujetos a cambio.</p>
                    </div>
                </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default MenuBook;