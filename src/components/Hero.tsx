import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Star } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-20 -left-20 w-96 h-96 bg-pink-pastel rounded-full blur-3xl opacity-50 animate-pulse"></div>
      <div className="absolute bottom-20 -right-20 w-96 h-96 bg-mint rounded-full blur-3xl opacity-50 animate-pulse" style={{ animationDelay: '1s' }}></div>

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-2 mb-6">
            <div className="flex text-strawberry">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
            </div>
            <span className="text-sm font-semibold uppercase tracking-widest text-chocolate/60">The Best in Town</span>
          </div>
          
          <h1 className="text-6xl lg:text-8xl font-serif font-bold text-chocolate leading-tight mb-6">
            Happiness in <br />
            <span className="text-strawberry italic">Every Scoop</span>
          </h1>
          
          <p className="text-xl text-chocolate/70 mb-10 max-w-lg leading-relaxed">
            Experience the magic of handcrafted artisanal ice cream made with love, fresh ingredients, and a dash of wonder.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <a href="#menu" className="px-8 py-4 bg-strawberry text-white rounded-full font-bold text-lg hover:bg-chocolate transition-all shadow-lg hover:shadow-strawberry/30 flex items-center gap-2 group">
              Explore Menu
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#about" className="px-8 py-4 border-2 border-chocolate text-chocolate rounded-full font-bold text-lg hover:bg-chocolate hover:text-white transition-all">
              Our Story
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative"
        >
          <div className="relative z-10 w-full aspect-square rounded-[40px] overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
            <img 
              src="https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&q=80&w=800" 
              alt="Delicious Ice Cream" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          
          {/* Floating Badges */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute -top-6 -right-6 glass-card p-4 rounded-2xl z-20"
          >
            <p className="text-strawberry font-bold text-2xl">100%</p>
            <p className="text-xs font-semibold uppercase text-chocolate/60">Natural</p>
          </motion.div>

          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute -bottom-6 -left-6 glass-card p-4 rounded-2xl z-20"
          >
            <p className="text-strawberry font-bold text-2xl">50+</p>
            <p className="text-xs font-semibold uppercase text-chocolate/60">Flavors</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
