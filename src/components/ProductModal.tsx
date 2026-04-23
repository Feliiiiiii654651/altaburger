import React, { useState, useEffect } from 'react';
import { X, Plus, Minus, ShoppingBag } from 'lucide-react';
import { MenuItem } from '../types';

interface ProductModalProps {
  isOpen: boolean;
  product: MenuItem | null;
  onClose: () => void;
  onAddToCart: (product: MenuItem, quantity: number) => void;
  initialQuantity?: number;
}

const ProductModal: React.FC<ProductModalProps> = ({
  isOpen,
  product,
  onClose,
  onAddToCart,
  initialQuantity = 1,
}) => {
  const [quantity, setQuantity] = useState(initialQuantity);

  // 🔥 sincroniza cantidad cuando abrís otro producto
  useEffect(() => {
    setQuantity(initialQuantity);
  }, [initialQuantity, product]);

  if (!isOpen || !product) return null;

  const handleAddToCart = () => {
    if (quantity > 0) {
      onAddToCart(product, quantity);
      onClose();
    }
  };

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="bg-neutral-900 border border-white/10 rounded-2xl max-w-md w-full shadow-2xl overflow-hidden">
          
          {/* Imagen */}
          <div className="relative h-64">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            <button
              onClick={onClose}
              className="absolute top-4 right-4 bg-black/60 hover:bg-alta-orange p-2 rounded-full"
            >
              <X className="w-5 h-5 text-white" />
            </button>
          </div>

          {/* Contenido */}
          <div className="p-6 space-y-4">
            <div className="flex justify-between items-start">
              <h2 className="font-display text-2xl uppercase">{product.name}</h2>
              <span className="font-display text-3xl text-alta-orange">
                ${product.price}
              </span>
            </div>

            <p className="text-gray-400">{product.description}</p>

            {/* Cantidad */}
            <div className="flex items-center justify-between bg-neutral-800/50 p-4 rounded-lg">
              <button
                onClick={() => setQuantity(q => Math.max(0, q - 1))}
                className="w-10 h-10 bg-alta-red rounded-full flex items-center justify-center"
              >
                <Minus />
              </button>

              <span className="text-3xl font-display">{quantity}</span>

              <button
                onClick={() => setQuantity(q => q + 1)}
                className="w-10 h-10 bg-alta-orange text-black rounded-full flex items-center justify-center"
              >
                <Plus />
              </button>
            </div>

            {/* Subtotal */}
            <div className="flex justify-between border-t border-white/10 pt-4">
              <span className="text-gray-400">Subtotal</span>
              <span className="font-display text-2xl text-alta-orange">
                ${product.price * quantity}
              </span>
            </div>

            {/* Botón */}
            <button
              onClick={handleAddToCart}
              disabled={quantity === 0}
              className="w-full bg-alta-orange text-black font-heading py-3 rounded-lg flex items-center justify-center gap-2 disabled:bg-gray-600"
            >
              <ShoppingBag />
              AGREGAR AL CARRITO
            </button>

            <button
              onClick={onClose}
              className="w-full bg-neutral-800 hover:bg-neutral-700 py-2 rounded-lg"
            >
              CANCELAR
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductModal;
