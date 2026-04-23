
import React, { useState } from 'react';
import { MENU_ITEMS } from '../constants';
import { Category, MenuItem } from '../types';
import { Check, Trash2, PlusCircle } from 'lucide-react';

interface PizzaBuilderProps {
  onAddPizza: (pizza: MenuItem, quantity: number) => void;
}

const PizzaBuilder: React.FC<PizzaBuilderProps> = ({ onAddPizza }) => {
  const [half1, setHalf1] = useState<MenuItem | null>(null);
  const [half2, setHalf2] = useState<MenuItem | null>(null);
  const [activeSide, setActiveSide] = useState<'left' | 'right'>('left');

  const pizzaOptions = MENU_ITEMS.filter(item => item.category === Category.PIZZAS);

  const handleSelectHalf = (pizza: MenuItem) => {
    if (activeSide === 'left') {
      setHalf1(pizza);
      setActiveSide('right');
    } else {
      setHalf2(pizza);
    }
  };

  const totalPrice = (half1 ? half1.price / 2 : 0) + (half2 ? half2.price / 2 : 0);

  const handleConfirm = () => {
    if (!half1 || !half2) return;
    
    const customPizza: MenuItem = {
      id: `custom-pizza-${half1.id}-${half2.id}`,
      name: `Pizza ½ ${half1.name} / ½ ${half2.name}`,
      description: `Mitad ${half1.name} y mitad ${half2.name}.`,
      price: totalPrice,
      category: Category.ARMA_TU_PIZZA,
      image: half1.image
    };

    onAddPizza(customPizza, 1);
    setHalf1(null);
    setHalf2(null);
    setActiveSide('left');
  };

  return (
    <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-right-4 duration-500">
      {/* Visual Preview */}
      <div className="relative w-full max-w-sm mx-auto aspect-square flex items-center justify-center select-none" style={{ WebkitTapHighlightColor: 'transparent' }}>
        {/* The Base */}
        <div className="absolute inset-0 bg-neutral-800 rounded-full border-4 border-dashed border-white/10 flex items-center justify-center">
          {!half1 && !half2 && <span className="text-gray-600 font-heading uppercase text-center px-8">Elegí las mitades de tu pizza</span>}
        </div>

        {/* Left Half */}
        <div 
          onClick={() => setActiveSide('left')}
          className={`absolute left-0 top-0 bottom-0 w-1/2 overflow-hidden rounded-l-full border-r-2 border-black/50 transition-all cursor-pointer ${activeSide === 'left' ? 'ring-4 ring-inset ring-alta-orange z-10 scale-105' : 'opacity-80'}`}
        >
          {half1 ? (
            <img src={half1.image} alt="Half 1" className="h-full w-[200%] max-w-none object-cover" />
          ) : (
            <div className="w-full h-full bg-neutral-900/50 flex items-center justify-center">
               <PlusCircle className="w-8 h-8 text-white/20" />
            </div>
          )}
        </div>

        {/* Right Half */}
        <div 
          onClick={() => setActiveSide('right')}
          className={`absolute right-0 top-0 bottom-0 w-1/2 overflow-hidden rounded-r-full border-l-2 border-black/50 transition-all cursor-pointer ${activeSide === 'right' ? 'ring-4 ring-inset ring-alta-orange z-10 scale-105' : 'opacity-80'}`}
        >
          {half2 ? (
            <img src={half2.image} alt="Half 2" className="h-full w-[200%] max-w-none object-cover -translate-x-1/2" />
          ) : (
            <div className="w-full h-full bg-neutral-900/50 flex items-center justify-center">
               <PlusCircle className="w-8 h-8 text-white/20" />
            </div>
          )}
        </div>

        {/* Selection Indicators */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex gap-20 pointer-events-none z-20">
             <div className={`p-2 rounded-full bg-black/80 text-white transition-opacity ${half1 ? 'opacity-100' : 'opacity-0'}`}><Check className="w-4 h-4" /></div>
             <div className={`p-2 rounded-full bg-black/80 text-white transition-opacity ${half2 ? 'opacity-100' : 'opacity-0'}`}><Check className="w-4 h-4" /></div>
        </div>
      </div>

      {/* Selector UI */}
      <div className="space-y-4">
        <div className="flex justify-between items-center border-b border-white/10 pb-2">
          <h3 className="font-heading text-white text-lg uppercase">
            Elegir {activeSide === 'left' ? 'Primera' : 'Segunda'} Mitad
          </h3>
          <div className="text-alta-orange font-display text-xl">
             Total: ${totalPrice}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-h-64 overflow-y-auto custom-scrollbar pr-2">
          {pizzaOptions.map(pizza => (
            <button
              key={pizza.id}
              onClick={() => handleSelectHalf(pizza)}
              className="group relative h-24 rounded-xl overflow-hidden border border-white/5 hover:border-alta-orange transition-all text-left outline-none"
              style={{ WebkitTapHighlightColor: 'transparent' }}
            >
              <img src={pizza.image} alt={pizza.name} className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity" />
              <div className="absolute inset-0 p-3 flex flex-col justify-end bg-gradient-to-t from-black to-transparent">
                <span className="text-white text-xs font-heading uppercase leading-tight">{pizza.name}</span>
                <span className="text-alta-orange text-[10px] font-bold">${Math.round(pizza.price / 2)} (Mitad)</span>
              </div>
            </button>
          ))}
        </div>

        <div className="flex gap-4 pt-4">
          <button 
            onClick={() => { setHalf1(null); setHalf2(null); setActiveSide('left'); }}
            className="flex-1 border border-white/10 text-gray-400 hover:text-white hover:bg-white/5 py-4 rounded-xl font-heading uppercase tracking-widest flex items-center justify-center gap-2"
          >
            <Trash2 className="w-5 h-5" /> Reiniciar
          </button>
          <button 
            disabled={!half1 || !half2}
            onClick={handleConfirm}
            className={`flex-[2] py-4 rounded-xl font-heading uppercase tracking-widest text-xl transition-all shadow-lg ${half1 && half2 ? 'bg-alta-orange text-black hover:bg-white animate-pulse' : 'bg-neutral-800 text-gray-500 cursor-not-allowed'}`}
          >
            Confirmar Pizza
          </button>
        </div>
      </div>
    </div>
  );
};

export default PizzaBuilder;
