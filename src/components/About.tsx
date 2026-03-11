import React from 'react';
import { motion } from 'motion/react';
import { Heart, Leaf, Zap } from 'lucide-react';

export const About: React.FC = () => {
  const features = [
    {
      icon: <Heart className="w-6 h-6" />,
      title: "Made with Love",
      desc: "Every batch is handcrafted with passion and attention to detail."
    },
    {
      icon: <Leaf className="w-6 h-6" />,
      title: "Fresh Ingredients",
      desc: "We source our milk and fruits from local organic farms daily."
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Unique Flavors",
      desc: "From classics to experimental blends, we have it all."
    }
  ];

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&q=80&w=400" 
                alt="Ice Cream Prep" 
                className="rounded-3xl shadow-lg mt-12"
                referrerPolicy="no-referrer"
              />
              <img 
                src="https://images.unsplash.com/photo-1567206563064-6f60f40a2b57?auto=format&fit=crop&q=80&w=400" 
                alt="Ice Cream Shop" 
                className="rounded-3xl shadow-lg"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-strawberry mb-4">Our Story</h2>
            <h3 className="text-4xl md:text-5xl font-serif font-bold text-chocolate mb-8 leading-tight">
              Crafting Sweet Memories <br /> Since 2010
            </h3>
            <p className="text-lg text-chocolate/70 mb-10 leading-relaxed">
              Frosty Delight started as a small family dream in a tiny kitchen. Today, we're proud to be your favorite neighborhood spot for artisanal treats. We believe that ice cream isn't just a dessert—it's an experience that brings people together.
            </p>

            <div className="space-y-8">
              {features.map((f, i) => (
                <div key={i} className="flex gap-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-pink-pastel rounded-2xl flex items-center justify-center text-strawberry">
                    {f.icon}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-chocolate mb-1">{f.title}</h4>
                    <p className="text-chocolate/60">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
