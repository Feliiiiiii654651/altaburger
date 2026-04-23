import React, { useState } from 'react';
import { X, MessageCircle, Utensils, CreditCard, User, Phone, FileText, ShoppingBag } from 'lucide-react';
import { WHATSAPP_NUMBER, PAYMENT_METHODS } from '../constants';
import { CartItem } from '../types';

interface TakeAwayModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  totalPrice: number;
}

const TakeAwayModal: React.FC<TakeAwayModalProps> = ({ isOpen, onClose, cartItems, totalPrice }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    payment: PAYMENT_METHODS[0],
    notes: ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Construct the order string from cart items
    const orderDetails = cartItems
        .map(item => `▪ ${item.quantity}x ${item.name} ($${item.price * item.quantity})`)
        .join('%0A');

    // Construct the WhatsApp message
    const message = `*NUEVO PEDIDO TAKE AWAY* 🍔%0A%0A` +
      `*Cliente:* ${formData.name}%0A` +
      `*Teléfono:* ${formData.phone}%0A` +
      `*Pago:* ${formData.payment}%0A` +
      `-----------------------%0A` +
      `*DETALLE DEL PEDIDO:*%0A` +
      orderDetails + `%0A` +
      `-----------------------%0A` +
      `*TOTAL: $${totalPrice}*%0A` +
      (formData.notes ? `%0A*Notas:* ${formData.notes}` : '');

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
    
    // Open WhatsApp
    window.open(url, '_blank');
    onClose();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-alta-dark w-full max-w-md rounded-2xl border border-alta-orange/30 shadow-2xl overflow-hidden relative animate-in zoom-in-95 duration-200 max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="bg-neutral-900 p-4 flex justify-between items-center border-b border-white/10 shrink-0">
            <h3 className="font-display text-2xl text-white uppercase tracking-wide flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-alta-orange" /> Confirmar Pedido
            </h3>
            <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
                <X className="w-6 h-6" />
            </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-6 space-y-6 custom-scrollbar">
            
            {/* Order Summary */}
            <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                <h4 className="text-alta-orange font-heading uppercase text-sm mb-3 border-b border-white/10 pb-2">Resumen</h4>
                <ul className="space-y-2 mb-3">
                    {cartItems.map(item => (
                        <li key={item.id} className="flex justify-between text-sm text-gray-300">
                            <span><span className="text-white font-bold">{item.quantity}x</span> {item.name}</span>
                            <span>${item.price * item.quantity}</span>
                        </li>
                    ))}
                </ul>
                <div className="flex justify-between items-center border-t border-white/10 pt-2 font-bold text-white text-lg">
                    <span>TOTAL</span>
                    <span className="text-alta-orange">${totalPrice}</span>
                </div>
            </div>

            {/* Form */}
            <form id="order-form" onSubmit={handleSubmit} className="space-y-4">
                
                {/* Name */}
                <div className="space-y-1">
                    <label className="text-gray-400 text-xs font-heading uppercase ml-1 flex items-center gap-1">
                        <User className="w-3 h-3" /> Nombre y Apellido
                    </label>
                    <input 
                        required
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Tu nombre completo"
                        className="w-full bg-neutral-950 border border-white/10 rounded-lg p-3 text-white focus:border-alta-orange focus:ring-1 focus:ring-alta-orange outline-none transition-all"
                    />
                </div>

                {/* Phone */}
                <div className="space-y-1">
                    <label className="text-gray-400 text-xs font-heading uppercase ml-1 flex items-center gap-1">
                        <Phone className="w-3 h-3" /> Teléfono
                    </label>
                    <input 
                        required
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Ej: 3834..."
                        className="w-full bg-neutral-950 border border-white/10 rounded-lg p-3 text-white focus:border-alta-orange focus:ring-1 focus:ring-alta-orange outline-none transition-all"
                    />
                </div>

                {/* Payment */}
                <div className="space-y-1">
                    <label className="text-gray-400 text-xs font-heading uppercase ml-1 flex items-center gap-1">
                        <CreditCard className="w-3 h-3" /> Forma de Pago
                    </label>
                    <div className="relative">
                        <select 
                            name="payment"
                            value={formData.payment}
                            onChange={handleChange}
                            className="w-full bg-neutral-950 border border-white/10 rounded-lg p-3 text-white focus:border-alta-orange focus:ring-1 focus:ring-alta-orange outline-none transition-all appearance-none cursor-pointer"
                        >
                            {PAYMENT_METHODS.map(method => (
                                <option key={method} value={method}>{method}</option>
                            ))}
                        </select>
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                            <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                        </div>
                    </div>
                </div>

                {/* Notes */}
                <div className="space-y-1">
                    <label className="text-gray-400 text-xs font-heading uppercase ml-1 flex items-center gap-1">
                        <FileText className="w-3 h-3" /> Notas (Opcional)
                    </label>
                    <textarea 
                        name="notes"
                        value={formData.notes}
                        onChange={handleChange}
                        placeholder="Ej: Sin mayonesa, poca sal, etc."
                        rows={2}
                        className="w-full bg-neutral-950 border border-white/10 rounded-lg p-3 text-white focus:border-alta-orange focus:ring-1 focus:ring-alta-orange outline-none transition-all resize-none"
                    />
                </div>
            </form>
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-neutral-900 border-t border-white/10 shrink-0">
            <button 
                type="submit"
                form="order-form"
                className="w-full bg-green-600 hover:bg-green-500 text-white font-bold font-heading text-xl py-3 rounded-xl shadow-lg hover:shadow-green-500/30 transition-all flex items-center justify-center gap-2"
            >
                <MessageCircle className="w-6 h-6 fill-white" />
                ENVIAR A WHATSAPP
            </button>
        </div>
      </div>
    </div>
  );
};

export default TakeAwayModal;