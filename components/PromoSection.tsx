import React from 'react';
import { TRANSLATIONS } from '../constants';
import { Language } from '../types';

interface PromoSectionProps {
  lang: Language;
}

const PromoSection: React.FC<PromoSectionProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang].promo;

  return (
    <section className="relative py-40 overflow-hidden bg-black text-white">
      {/* Background with Parallax Feel */}
      <div className="absolute inset-0 opacity-40">
        <img 
          src="https://images.unsplash.com/photo-1618410320928-25228d811631?auto=format&fit=crop&q=80&w=2000" 
          alt="Technical Background" 
          className="w-full h-full object-cover object-center scale-105 animate-pulse-slow"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black"></div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10 grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
        
        {/* Text Content */}
        <div className="order-2 md:order-1">
          <div className="flex items-center gap-4 mb-8">
            <div className="h-[1px] w-12 bg-accent"></div>
            <span className="text-accent text-xs font-bold uppercase tracking-[0.3em]">{t.label}</span>
          </div>
          
          <h2 className="text-5xl md:text-7xl font-bold leading-none mb-8 tracking-tighter">
            {t.headline.split(' ').map((word: string, i: number) => (
              <span key={i} className="block">{word}</span>
            ))}
          </h2>
          
          <p className="text-gray-400 text-lg md:text-xl max-w-lg leading-relaxed mb-12 border-l-2 border-white/10 pl-6">
            {t.description}
          </p>

          <div className="flex gap-8">
            <div className="text-center">
              <span className="block text-3xl font-bold text-white mb-1">40<span className="text-sm align-top text-accent">h</span></span>
              <span className="text-[10px] uppercase tracking-widest text-gray-500">Battery Life</span>
            </div>
            <div className="text-center">
              <span className="block text-3xl font-bold text-white mb-1">0.1<span className="text-sm align-top text-accent">ms</span></span>
              <span className="text-[10px] uppercase tracking-widest text-gray-500">Latency</span>
            </div>
            <div className="text-center">
              <span className="block text-3xl font-bold text-white mb-1">8<span className="text-sm align-top text-accent">K</span></span>
              <span className="text-[10px] uppercase tracking-widest text-gray-500">Resolution</span>
            </div>
          </div>
        </div>

        {/* Visual Element */}
        <div className="order-1 md:order-2 flex justify-center">
           <div 
             className="relative w-[300px] md:w-[400px] aspect-[3/4] rounded-full border border-white/10 flex items-center justify-center p-12 shadow-2xl overflow-hidden group"
           >
              {/* Image in Circle */}
              <img 
                 src="https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&q=80&w=800" 
                 alt="Vexon Chip Technology"
                 className="absolute inset-0 w-full h-full object-cover"
              />

              {/* Overlay Gradient for depth */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              
              {/* Spinning Ring */}
              <div className="absolute inset-0 rounded-full border border-white/20 scale-110 animate-spin-slow border-dashed pointer-events-none"></div>
              
              {/* Floating Badge */}
              <div className="absolute -bottom-6 -left-6 bg-white text-black p-6 rounded-3xl shadow-xl max-w-[180px] z-10 transition-transform duration-500 group-hover:scale-105">
                 <p className="text-xs font-bold uppercase tracking-wider mb-1">Vexon Chip</p>
                 <p className="text-[10px] leading-tight opacity-70">Next-gen processing for lossless audio decoding.</p>
              </div>
           </div>
        </div>

      </div>
    </section>
  );
};

export default PromoSection;