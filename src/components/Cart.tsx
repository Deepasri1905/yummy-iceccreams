import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShoppingBag, Trash2, Plus, Minus } from 'lucide-react';
import { MenuItem } from '../types';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  items: { item: MenuItem; quantity: number }[];
  onUpdateQuantity: (id: number, delta: number) => void;
  onRemove: (id: number) => void;
}

export const Cart: React.FC<CartProps> = ({ isOpen, onClose, items, onUpdateQuantity, onRemove }) => {
  const total = items.reduce((sum, { item, quantity }) => sum + item.price * quantity, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-chocolate/40 backdrop-blur-sm z-[60]"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-white z-[70] shadow-2xl flex flex-col"
          >
            <div className="p-6 border-b border-chocolate/5 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <ShoppingBag className="text-strawberry w-6 h-6" />
                <h2 className="text-2xl font-bold text-chocolate">Your Cart</h2>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-cream rounded-full transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center opacity-40">
                  <IceCreamIcon className="w-20 h-20 mb-4" />
                  <p className="text-xl font-bold">Your cart is empty</p>
                  <p>Time to add some sweetness!</p>
                </div>
              ) : (
                items.map(({ item, quantity }) => (
                  <div key={item.id} className="flex gap-4 group">
                    <div className={`w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0 ${item.color}`}>
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between mb-1">
                        <h4 className="font-bold text-chocolate">{item.name}</h4>
                        <button onClick={() => onRemove(item.id)} className="text-chocolate/30 hover:text-strawberry transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-sm text-chocolate/50 mb-3">${item.price.toFixed(2)}</p>
                      <div className="flex items-center gap-3">
                        <button 
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          className="w-8 h-8 rounded-lg bg-cream flex items-center justify-center hover:bg-pink-pastel transition-colors"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="font-bold w-4 text-center">{quantity}</span>
                        <button 
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          className="w-8 h-8 rounded-lg bg-cream flex items-center justify-center hover:bg-pink-pastel transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="p-6 bg-cream border-t border-chocolate/5">
              <div className="flex justify-between items-center mb-6">
                <span className="text-chocolate/60 font-medium">Subtotal</span>
                <span className="text-3xl font-bold text-chocolate">${total.toFixed(2)}</span>
              </div>
              <button 
                disabled={items.length === 0}
                className="w-full py-5 bg-strawberry text-white rounded-2xl font-bold text-lg hover:bg-chocolate transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-strawberry/20"
              >
                Checkout Now
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

const IceCreamIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 17c5 0 8-2.69 8-6H4c0 3.31 3 6 8 6zm-5.5-6h11c0-3.31-2.46-6-5.5-6s-5.5 2.69-5.5 6z" />
    <path d="m12 17 4 5H8l4-5z" />
  </svg>
);
