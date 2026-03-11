import React from 'react';
import { motion } from 'motion/react';
import { Tag, Clock, Gift } from 'lucide-react';

export const SpecialOffers: React.FC = () => {
  const offers = [
    {
      icon: <Tag className="w-8 h-8" />,
      title: "Buy 2 Get 1 Free",
      desc: "Every Tuesday on all classic flavors. Perfect for sharing!",
      color: "bg-pink-pastel"
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Happy Hour",
      desc: "20% off all premium scoops from 4 PM to 6 PM daily.",
      color: "bg-mint"
    },
    {
      icon: <Gift className="w-8 h-8" />,
      title: "Birthday Treat",
      desc: "Get a free double scoop on your birthday! Just show your ID.",
      color: "bg-cream"
    }
  ];

  return (
    <section id="offers" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-strawberry mb-4">Specials</h2>
          <h3 className="text-4xl md:text-5xl font-serif font-bold text-chocolate">Sweet Deals for You</h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {offers.map((offer, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className={`${offer.color} p-10 rounded-[40px] border-2 border-chocolate/5 hover:border-strawberry/30 transition-all group`}
            >
              <div className="mb-8 text-strawberry group-hover:scale-110 transition-transform origin-left">
                {offer.icon}
              </div>
              <h4 className="text-2xl font-bold text-chocolate mb-4">{offer.title}</h4>
              <p className="text-chocolate/70 leading-relaxed mb-8">{offer.desc}</p>
              <button className="text-strawberry font-bold flex items-center gap-2 group/link">
                Learn More
                <span className="w-8 h-0.5 bg-strawberry group-hover/link:w-12 transition-all"></span>
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
