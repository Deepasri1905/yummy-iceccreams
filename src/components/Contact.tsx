import React from 'react';
import { motion } from 'motion/react';
import { Send, MapPin, Phone, Mail } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-white rounded-[60px] overflow-hidden shadow-2xl grid md:grid-cols-2">
          <div className="p-12 md:p-20 bg-chocolate text-white">
            <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-strawberry mb-4">Contact Us</h2>
            <h3 className="text-4xl md:text-5xl font-serif font-bold mb-12">Get in Touch</h3>
            
            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-strawberry">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-1">Visit Us</h4>
                  <p className="text-white/60">123 Sweet Street, Dessert Valley, CA 90210</p>
                </div>
              </div>
              
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-strawberry">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-1">Call Us</h4>
                  <p className="text-white/60">+1 (555) 123-4567</p>
                </div>
              </div>
              
              <div className="flex gap-6">
                <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-strawberry">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-xl mb-1">Email Us</h4>
                  <p className="text-white/60">hello@frostydelight.com</p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-12 md:p-20">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-bold text-chocolate/60 uppercase tracking-widest mb-2">Full Name</label>
                <input 
                  type="text" 
                  placeholder="John Doe"
                  className="w-full px-6 py-4 bg-cream rounded-2xl border-2 border-transparent focus:border-strawberry outline-none transition-all"
                />
              </div>
              
              <div>
                <label className="block text-sm font-bold text-chocolate/60 uppercase tracking-widest mb-2">Email Address</label>
                <input 
                  type="email" 
                  placeholder="john@example.com"
                  className="w-full px-6 py-4 bg-cream rounded-2xl border-2 border-transparent focus:border-strawberry outline-none transition-all"
                />
              </div>
              
              <div>
                <label className="block text-sm font-bold text-chocolate/60 uppercase tracking-widest mb-2">Message</label>
                <textarea 
                  rows={4}
                  placeholder="Tell us about your favorite flavor..."
                  className="w-full px-6 py-4 bg-cream rounded-2xl border-2 border-transparent focus:border-strawberry outline-none transition-all resize-none"
                ></textarea>
              </div>
              
              <button className="w-full py-5 bg-strawberry text-white rounded-2xl font-bold text-lg hover:bg-chocolate transition-all flex items-center justify-center gap-3 shadow-lg hover:shadow-strawberry/20">
                Send Message
                <Send className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
