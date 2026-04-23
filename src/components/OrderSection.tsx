import React, { useState } from 'react';
import { WHATSAPP_NUMBER, MENU_ITEMS } from '../constants';
import { MessageCircle, ShoppingBag, ChevronRight, Trash2, ArrowLeft, UtensilsCrossed, Pizza, Sandwich, Flame, Users, Gift, Zap, Info, Wand2 } from 'lucide-react';
import TakeAwayModal from './TakeAwayModal';
import ProductModal from './ProductModal';
import PizzaBuilder from './PizzaBuilder';
import { CartItem, MenuItem, Category } from '../types';

const OrderSection: React.FC = () => {
  const [isTakeAwayModalOpen, setIsTakeAwayModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<MenuItem | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);

  // Category Display Data
  const categoryCards = [
    { 
        id: Category.BURGERS, 
        label: 'Hamburguesas', 
        icon: <Flame className="w-8 h-8" />,
        image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?q=80&w=800&auto=format&fit=crop',
        description: 'Doble carne, cheddar y mucho bacon.'
    },
    { 
        id: Category.PIZZAS, 
        label: 'Pizzas', 
        icon: <Pizza className="w-8 h-8" />,
        image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=800&auto=format&fit=crop',
        description: 'Masa madre y muzzarella premium.'
    },
    { 
        id: Category.ARMA_TU_PIZZA, 
        label: 'Arma tu Pizza', 
        icon: <Wand2 className="w-8 h-8" />,
        image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=800&auto=format&fit=crop',
        description: 'Elegí dos gustos y armala a tu pinta.',
        isSpecial: true
    },
    { 
        id: Category.AL_PLATO, 
        label: 'Al Plato', 
        icon: <UtensilsCrossed className="w-8 h-8" />,
        image: 'https://alicante.com.ar/wp-content/uploads/2022/06/jpeg-optimizer_iStock-1057832648-1.jpg',
        description: 'Milanesa y lomo al plato.'
    },
    { 
        id: Category.SANDWICHES, 
        label: 'Sandwiches', 
        icon: <Sandwich className="w-8 h-8" />,
        image: 'https://www.circuitogastronomico.com/wp-content/uploads/2023/04/pizzar-lomito-2.jpg',
        description: 'Milanesas, lomitos y tostados.'
    },
    { 
        id: Category.PICADAS, 
        label: 'Picadas', 
        icon: <Users className="w-8 h-8" />, 
        image: 'https://acdn-us.mitiendanube.com/stores/001/241/264/products/picada-15-4f454ca15765e0cf1c17316015201921-480-0.jpg',
        description: 'Para compartir en grupo.'
    },
    { 
        id: Category.PROMOS, 
        label: 'Promos', 
        icon: <Zap className="w-8 h-8" />,
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop',
        description: '¡Ofertas increíbles!',
        isPromo: true
    },
    { 
        id: Category.CAJITA_FELIZ, 
        label: 'Cajita Feliz', 
        icon: <Gift className="w-8 h-8" />,
        image: 'https://i.pinimg.com/236x/04/fe/b3/04feb3e3b6caf693608507788dc4c0b6.jpg',
        description: 'Especial para los niños.'
    }
  ];

  const handleProductConfirm = (item: MenuItem, quantity: number) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(cartItem => cartItem.id === item.id);
      if (existingItem) {
        return prevCart.map(cartItem => 
          cartItem.id === item.id ? { ...cartItem, quantity: quantity } : cartItem
        );
      } else {
        return [...prevCart, { ...item, quantity }];
      }
    });
  };

  const getQuantity = (id: string) => {
    return cart.find(item => item.id === id)?.quantity || 0;
  };

  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const itemsInCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=Hola%20Alta%20Burger!%20Quiero%20hacer%20un%20pedido`;

  return (
    <div id="order" className="py-24 bg-alta-black relative overflow-hidden min-h-screen">
        <div className="absolute top-0 right-0 w-96 h-96 bg-alta-orange/10 rounded-full filter blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-alta-red/10 rounded-full filter blur-[100px] pointer-events-none"></div>

        <div className="max-w-6xl mx-auto px-4 relative z-10">
            <div className="text-center mb-12">
                <h2 className="text-4xl md:text-6xl font-display text-white mb-4 uppercase">
                    Pedí Online
                </h2>
                <p className="text-xl text-gray-400 max-w-2xl mx-auto font-body">
                    Elegí una categoría, hacé click en el producto para ver detalles y sumalo a tu pedido.
                </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                   {!selectedCategory ? (
                       <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                           {categoryCards.map((cat) => (
                               <button 
                                   key={cat.id}
                                   onClick={() => setSelectedCategory(cat.id)}
                                   className={`group relative h-64 w-full rounded-2xl overflow-hidden border transition-all duration-300 text-left ${
                                     (cat as any).isPromo 
                                       ? 'border-alta-orange/80 bg-gradient-to-br from-alta-orange/20 to-alta-red/20 shadow-lg shadow-alta-orange/50 hover:shadow-xl hover:shadow-alta-orange/70' 
                                       : (cat as any).isSpecial
                                       ? 'border-purple-500/50 bg-purple-500/10 hover:border-purple-400'
                                       : 'border-white/10 hover:border-alta-orange'
                                   }`}
                               >
                                   <div className="absolute inset-0">
                                       <img src={cat.image} alt={cat.label} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                       <div className={`absolute inset-0 opacity-80 group-hover:opacity-70 transition-opacity ${
                                         (cat as any).isPromo 
                                           ? 'bg-gradient-to-t from-alta-orange via-black/60 to-transparent' 
                                           : (cat as any).isSpecial
                                           ? 'bg-gradient-to-t from-purple-900 via-black/60 to-transparent'
                                           : 'bg-gradient-to-t from-black via-black/50 to-transparent'
                                       }`}></div>
                                   </div>
                                   <div className="absolute bottom-0 left-0 p-6 w-full">
                                       <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-4 text-black group-hover:scale-110 transition-transform ${
                                         (cat as any).isPromo ? 'bg-alta-red animate-pulse' : (cat as any).isSpecial ? 'bg-purple-400' : 'bg-alta-orange'
                                       }`}>
                                           {cat.icon}
                                       </div>
                                       <h3 className={`font-display text-2xl uppercase mb-1 ${
                                         (cat as any).isPromo ? 'text-alta-orange' : (cat as any).isSpecial ? 'text-purple-300' : 'text-white'
                                       }`}>{cat.label}</h3>
                                       <p className="text-gray-300 text-sm font-body">{cat.description}</p>
                                   </div>
                               </button>
                           ))}
                       </div>
                   ) : selectedCategory === Category.ARMA_TU_PIZZA ? (
                       <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                           <button 
                                onClick={() => setSelectedCategory(null)}
                                className="mb-6 flex items-center gap-2 text-alta-orange hover:text-white transition-colors font-heading uppercase text-sm tracking-widest"
                           >
                               <ArrowLeft className="w-4 h-4" /> Volver a Categorías
                           </button>

                           <h3 className="font-display text-3xl text-white mb-6 border-b border-white/10 pb-4 flex items-center gap-3">
                               <Wand2 className="w-8 h-8 text-purple-400" /> {selectedCategory}
                           </h3>
                           
                           <PizzaBuilder onAddPizza={handleProductConfirm} />
                       </div>
                   ) : (
                       <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                           <button 
                                onClick={() => setSelectedCategory(null)}
                                className="mb-6 flex items-center gap-2 text-alta-orange hover:text-white transition-colors font-heading uppercase text-sm tracking-widest"
                           >
                               <ArrowLeft className="w-4 h-4" /> Volver a Categorías
                           </button>

                           <h3 className="font-display text-3xl text-white mb-6 border-b border-white/10 pb-4">
                               {selectedCategory}
                           </h3>
                           
                           <div className="grid sm:grid-cols-2 gap-4">
                                {MENU_ITEMS.filter(item => item.category === selectedCategory).map((item) => {
                                    const qty = getQuantity(item.id);
                                    return (
                                    <button 
                                        key={item.id} 
                                        onClick={() => setSelectedProduct(item)}
                                        className="bg-neutral-900/50 border border-white/5 rounded-xl p-4 flex gap-4 hover:border-alta-orange/50 transition-all group relative overflow-hidden text-left"
                                    >
                                        <div className="w-24 h-24 shrink-0 rounded-lg overflow-hidden relative">
                                            <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                            {qty > 0 && (
                                                <div className="absolute inset-0 bg-alta-orange/90 flex items-center justify-center backdrop-blur-sm animate-in fade-in">
                                                    <span className="text-black font-bold font-heading text-2xl">{qty}</span>
                                                </div>
                                            )}
                                        </div>
                                        
                                        <div className="flex flex-col justify-between flex-1">
                                            <div>
                                                <div className="flex justify-between items-start">
                                                    <h4 className="font-heading text-white text-lg leading-tight mb-1 group-hover:text-alta-orange transition-colors">{item.name}</h4>
                                                    <span className="text-alta-orange font-bold font-display">${item.price}</span>
                                                </div>
                                                <p className="text-gray-500 text-xs line-clamp-2 leading-snug">{item.description}</p>
                                            </div>
                                            
                                            <div className="mt-2 flex items-center gap-1 text-[10px] text-gray-500 uppercase tracking-tighter">
                                                <Info className="w-3 h-3 text-alta-orange" />
                                                Click para ver detalle y elegir cantidad
                                            </div>
                                        </div>
                                    </button>
                                    );
                                })}
                           </div>
                       </div>
                   )}
                </div>

                <div className="hidden lg:block lg:col-span-1">
                    <div className="sticky top-24 space-y-6">
                        <div className="bg-neutral-900 border border-white/10 rounded-2xl p-6 shadow-xl relative overflow-hidden">
                            {cart.length > 0 ? (
                                <>
                                    <div className="flex items-center justify-between mb-4 border-b border-white/10 pb-4">
                                        <h3 className="font-heading text-xl text-white">Tu Pedido</h3>
                                        <button onClick={() => setCart([])} className="text-xs text-red-500 hover:text-red-400 flex items-center gap-1">
                                            <Trash2 className="w-3 h-3" /> Borrar
                                        </button>
                                    </div>
                                    
                                    <div className="space-y-3 mb-6 max-h-[300px] overflow-y-auto custom-scrollbar pr-2">
                                        {cart.map(item => (
                                            <div key={item.id} className="flex justify-between items-center text-sm group">
                                                <div className="text-gray-300">
                                                    <span className="text-alta-orange font-bold mr-2">{item.quantity}x</span> 
                                                    {item.name}
                                                </div>
                                                <div className="flex items-center gap-3">
                                                  <div className="text-white font-medium">${item.price * item.quantity}</div>
                                                  <button 
                                                    onClick={() => setSelectedProduct(item)}
                                                    className="opacity-0 group-hover:opacity-100 transition-opacity text-alta-orange hover:text-white"
                                                  >
                                                    <Zap className="w-3 h-3 fill-current" />
                                                  </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="border-t border-white/10 pt-4 mb-6">
                                        <div className="flex justify-between items-end">
                                            <span className="text-gray-400 uppercase text-sm tracking-widest">Total</span>
                                            <span className="text-3xl font-display text-white">${totalPrice}</span>
                                        </div>
                                    </div>

                                    <button 
                                        onClick={() => setIsTakeAwayModalOpen(true)}
                                        className="w-full bg-alta-orange text-black font-heading text-xl py-3 rounded hover:bg-white transition-colors shadow-lg shadow-alta-orange/20 flex items-center justify-center gap-2 animate-pulse"
                                    >
                                        CONFIRMAR PEDIDO <ChevronRight className="w-5 h-5" />
                                    </button>
                                </>
                            ) : (
                                <div className="text-center py-8 opacity-50">
                                    <ShoppingBag className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                                    <p className="text-gray-400 font-heading text-lg">Tu carrito está vacío</p>
                                    <p className="text-gray-600 text-sm">Seleccioná una categoría y tocá un producto.</p>
                                </div>
                            )}
                        </div>
                        
                         <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-4 flex items-center justify-between">
                            <div>
                                <h4 className="text-white font-heading text-sm">¿Dudas? Hablá con nosotros</h4>
                                <p className="text-gray-500 text-xs">Atención personalizada</p>
                            </div>
                            <a 
                                href={whatsappLink}
                                target="_blank"
                                rel="noreferrer" 
                                className="bg-green-600 p-2 rounded-full hover:bg-green-500 transition-colors shadow-lg"
                            >
                                <MessageCircle className="w-5 h-5 text-white" />
                            </a>
                        </div>
                    </div>
                </div>

                {itemsInCartCount > 0 && (
                    <div className="lg:hidden fixed bottom-0 left-0 w-full bg-neutral-900 border-t border-alta-orange/30 p-4 z-40 shadow-[0_-5px_20px_rgba(0,0,0,0.5)] animate-in slide-in-from-bottom duration-300">
                        <div className="flex justify-between items-center mb-2">
                            <div className="flex flex-col">
                                <span className="text-gray-400 text-xs uppercase">Total ({itemsInCartCount} items)</span>
                                <span className="text-2xl font-display text-white">${totalPrice}</span>
                            </div>
                            <button 
                                onClick={() => setIsTakeAwayModalOpen(true)}
                                className="bg-alta-orange text-black font-heading px-6 py-2 rounded-lg hover:bg-white transition-colors flex items-center gap-2"
                            >
                                PEDIR <ChevronRight className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>

        {/* Product Selection Modal */}
        <ProductModal
            isOpen={!!selectedProduct}
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
            onAddToCart={handleProductConfirm}
            initialQuantity={
                selectedProduct ? getQuantity(selectedProduct.id) || 1 : 1
            }
        />


        {/* Order Checkout Modal */}
        <TakeAwayModal 
            isOpen={isTakeAwayModalOpen} 
            onClose={() => setIsTakeAwayModalOpen(false)} 
            cartItems={cart}
            totalPrice={totalPrice}
        />
    </div>
  );
};

export default OrderSection;