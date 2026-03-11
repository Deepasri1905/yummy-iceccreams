import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, ShoppingCart } from 'lucide-react';
import { MENU_ITEMS, MenuItem } from '../types';

interface MenuProps {
  onAddToCart: (item: MenuItem) => void;
}

export const Menu: React.FC<MenuProps> = ({ onAddToCart }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const categories = ['All', 'Classic', 'Premium', 'Seasonal', 'Vegan'];

  const filteredItems = activeCategory === 'All' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-strawberry mb-4">The Menu</h2>
          <h3 className="text-4xl md:text-5xl font-serif font-bold text-chocolate mb-8">Explore Our Flavors</h3>
          
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full font-bold transition-all ${
                  activeCategory === cat 
                  ? 'bg-strawberry text-white shadow-lg' 
                  : 'bg-white text-chocolate hover:bg-pink-pastel'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className={`group relative rounded-[32px] overflow-hidden ${item.color} p-4 hover:shadow-2xl transition-all duration-500`}
              >
                <div className="relative aspect-square rounded-2xl overflow-hidden mb-6">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-bold text-chocolate">
                    ${item.price.toFixed(2)}
                  </div>
                </div>

                <div className="px-2">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-chocolate/50 mb-1 block">
                    {item.category}
                  </span>
                  <h4 className="text-xl font-bold text-chocolate mb-2">{item.name}</h4>
                  <p className="text-sm text-chocolate/60 mb-6 line-clamp-2">{item.description}</p>
                  
                  <button 
                    onClick={() => onAddToCart(item)}
                    className="w-full py-3 bg-white text-chocolate rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-strawberry hover:text-white transition-all group/btn"
                  >
                    <Plus className="w-5 h-5 group-hover/btn:rotate-90 transition-transform" />
                    Add to Cart
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
