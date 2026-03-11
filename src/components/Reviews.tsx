import React from 'react';
import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';
import { REVIEWS } from '../types';

export const Reviews: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-strawberry mb-4">Testimonials</h2>
          <h3 className="text-4xl md:text-5xl font-serif font-bold text-chocolate">What Our Fans Say</h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {REVIEWS.map((review, i) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="bg-cream p-10 rounded-[40px] relative"
            >
              <Quote className="absolute top-8 right-8 w-12 h-12 text-strawberry/10" />
              
              <div className="flex text-strawberry mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              
              <p className="text-lg text-chocolate/80 italic mb-8 leading-relaxed">
                "{review.comment}"
              </p>
              
              <div className="flex items-center gap-4">
                <img 
                  src={review.avatar} 
                  alt={review.name} 
                  className="w-12 h-12 rounded-full border-2 border-strawberry"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-bold text-chocolate">{review.name}</h4>
                  <p className="text-xs text-chocolate/50 uppercase tracking-widest">Happy Customer</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
