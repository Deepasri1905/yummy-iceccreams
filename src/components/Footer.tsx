import React from 'react';
import { IceCream, Instagram, Twitter, Facebook, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-8">
              <div className="bg-strawberry p-2 rounded-full">
                <IceCream className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-bold font-serif text-chocolate tracking-tight">Frosty Delight</span>
            </div>
            <p className="text-lg text-chocolate/60 max-w-sm mb-8 leading-relaxed">
              Spreading joy one scoop at a time. Join our community of ice cream lovers and stay updated with our latest flavors.
            </p>
            <div className="flex gap-4">
              {[Instagram, Twitter, Facebook].map((Icon, i) => (
                <a key={i} href="#" className="w-12 h-12 bg-cream rounded-full flex items-center justify-center text-chocolate hover:bg-strawberry hover:text-white transition-all">
                  <Icon className="w-6 h-6" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xl font-bold text-chocolate mb-8">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'About Us', 'Menu', 'Special Offers', 'Gallery', 'Contact'].map(link => (
                <li key={link}>
                  <a href={`#${link.toLowerCase().replace(' ', '')}`} className="text-chocolate/60 hover:text-strawberry transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-bold text-chocolate mb-8">Newsletter</h4>
            <p className="text-chocolate/60 mb-6">Get sweet updates in your inbox.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email" 
                className="bg-cream px-4 py-3 rounded-xl outline-none w-full focus:ring-2 ring-strawberry/20"
              />
              <button className="bg-strawberry text-white px-6 py-3 rounded-xl font-bold hover:bg-chocolate transition-all">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-chocolate/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-chocolate/40 text-sm">
            © 2026 Frosty Delight. All rights reserved.
          </p>
          <p className="text-chocolate/40 text-sm flex items-center gap-1">
            Made with <Heart className="w-4 h-4 text-strawberry fill-current" /> for ice cream lovers.
          </p>
        </div>
      </div>
    </footer>
  );
};
