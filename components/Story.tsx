import React from 'react';
import { Language, SectionId } from '../types';
import { TRANSLATIONS } from '../constants';
import { Atom } from 'lucide-react';

interface StoryProps {
  lang: Language;
}

const Story: React.FC<StoryProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang].story;

  return (
    <section className="min-h-screen pt-32 pb-20 px-6 md:px-12 max-w-[1600px] mx-auto animate-fade-up">
      
      {/* Header */}
      <div className="text-center mb-20">
        <div className="inline-flex justify-center mb-6">
            <div className="w-16 h-16 bg-primary dark:bg-white text-background dark:text-black rounded-full flex items-center justify-center animate-spin-slow">
              <Atom size={32} />
            </div>
        </div>
        <h1 className="text-5xl md:text-7xl font-light text-primary dark:text-white mb-6 tracking-tight">
          {t.title}
        </h1>
        <p className="text-xl text-secondary max-w-2xl mx-auto font-light">
          {t.subtitle}
        </p>
      </div>

      {/* Content Blocks */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-center mb-32">
        <div className="relative aspect-square md:aspect-[4/3] rounded-[3rem] overflow-hidden group">
          <img 
            src="https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&q=80&w=1200" 
            alt="VEXON Engineering Lab" 
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            loading="lazy"
          />
        </div>
        <div>
          <h2 className="text-3xl font-bold text-primary dark:text-white mb-6">{t.aboutTitle}</h2>
          <p className="text-secondary text-lg leading-relaxed mb-8">
            {t.aboutText}
          </p>
          <div className="h-1 w-20 bg-accent rounded-full"></div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 items-center">
        <div className="order-2 md:order-1">
          <h2 className="text-3xl font-bold text-primary dark:text-white mb-6">{t.visionTitle}</h2>
          <p className="text-secondary text-lg leading-relaxed mb-8">
            {t.visionText}
          </p>
           <div className="flex gap-4">
              <span className="px-4 py-2 border border-border dark:border-white/10 rounded-full text-xs font-mono uppercase text-secondary">Recycled Aluminum</span>
              <span className="px-4 py-2 border border-border dark:border-white/10 rounded-full text-xs font-mono uppercase text-secondary">Carbon Neutral</span>
           </div>
        </div>
        <div className="relative aspect-square md:aspect-[4/3] rounded-[3rem] overflow-hidden group order-1 md:order-2">
          <img 
            src="https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&q=80&w=1200" 
            alt="Sustainability at VEXON" 
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            loading="lazy"
          />
        </div>
      </div>

    </section>
  );
};

export default Story;