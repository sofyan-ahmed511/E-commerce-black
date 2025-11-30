import React from 'react';
import { ArrowUpRight, Play, Plus, Atom } from 'lucide-react';
import { SectionId, Language, Page } from '../types';
import { TRANSLATIONS } from '../constants';

interface HeroProps {
  lang: Language;
  setCurrentPage: (page: Page) => void;
}

const Hero: React.FC<HeroProps> = ({ lang, setCurrentPage }) => {
  const t = TRANSLATIONS[lang].hero;

  return (
    <section id={SectionId.HERO} className="relative min-h-screen flex items-center justify-center px-6 md:px-12 py-32 md:py-40 overflow-hidden bg-background">

      {/* Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80vw] h-[400px] bg-accent/10 dark:bg-blue-900/20 blur-[120px] rounded-full pointer-events-none will-change-transform"></div>

      <div className="max-w-[1600px] w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-center relative z-10">

        {/* --- LEFT COLUMN (Stacked Cards) --- */}
        <div className="lg:col-span-3 flex flex-col gap-6 h-auto md:h-[600px] order-2 lg:order-1">

          {/* Top Card: Headphones */}
          <div
            onClick={() => setCurrentPage(Page.SHOP)}
            className="flex-grow-[1.5] h-[300px] md:h-auto rounded-[2.5rem] relative overflow-hidden group p-6 flex flex-col justify-between transition-all duration-500 hover:scale-[1.02] border border-black/5 dark:border-white/5 cursor-pointer"
          >
            {/* Optimized Image */}
            <img
              src="https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&q=80&w=800"
              alt="VEXON Studio Headphones"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="eager" // Critical for LCP
              fetchPriority="high"
            />
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors"></div>
            <div className="relative z-20 mt-auto">
              <h3 className="text-white text-sm font-bold uppercase tracking-widest mb-1 shadow-black/50 drop-shadow-md">VEXON STUDIO</h3>
              <p className="text-white/80 text-xs font-mono">$349</p>
            </div>
            <div className="absolute bottom-6 right-6 w-8 h-8 bg-white/20 backdrop-blur rounded-full flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors z-20">
              <Plus size={14} />
            </div>
          </div>

          {/* Bottom Card: Earbuds */}
          <div
            onClick={() => setCurrentPage(Page.SHOP)}
            className="flex-grow-[1] h-[200px] md:h-auto rounded-[2.5rem] relative overflow-hidden group p-6 flex flex-col justify-end transition-all duration-500 hover:scale-[1.02] border border-border dark:border-white/5 cursor-pointer"
          >
            {/* Optimized Image */}
            <img
              src="https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&q=80&w=600"
              alt="VEXON Pods Air"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            <div className="relative z-20">
              <div className="w-1.5 h-1.5 bg-white rounded-full mb-2"></div>
              <h3 className="text-white text-xs font-bold uppercase tracking-widest drop-shadow-md">PODS AIR</h3>
              <p className="text-white/80 text-[10px] font-mono mt-1">$199</p>
            </div>
            <div className="absolute top-6 left-6 w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors z-20 rtl:right-6 rtl:left-auto">
              <Plus size={14} />
            </div>
          </div>

        </div>

        {/* --- MIDDLE COLUMN (Dark Central Card: Watch) --- */}
        <div className="lg:col-span-4 h-[400px] md:h-[600px] order-3 lg:order-2">
          <div
            onClick={() => setCurrentPage(Page.SHOP)}
            className="w-full h-full rounded-[2.5rem] relative overflow-hidden group p-8 flex flex-col items-center border border-border dark:border-white/5 hover:border-primary/20 dark:hover:border-white/10 transition-colors cursor-pointer"
          >
            {/* Optimized Image */}
            <img
              src="https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&q=80&w=800"
              alt="VEXON Watch Ultra"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="eager"
            />
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors"></div>

            <div className="absolute top-10 left-1/2 -translate-x-1/2 z-30">
              <div className="w-24 h-24 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center cursor-pointer hover:scale-110 transition-transform duration-300 border border-white/10 group-hover:border-white/30">
                <span className="text-[9px] text-white font-mono uppercase text-center leading-tight whitespace-pre-line">{t.view3d}</span>
              </div>
            </div>

            <div className="absolute bottom-12 text-center z-20">
              <div className="mb-2">
                <Atom className="w-6 h-6 text-white mx-auto opacity-80" />
              </div>
              <h3 className="text-white text-sm font-bold uppercase tracking-[0.2em] mb-1 drop-shadow-md">VEXON ULTRA</h3>
              <p className="text-white/70 text-[9px] uppercase tracking-widest">Timeless Engineering</p>
            </div>

          </div>
        </div>

        {/* --- RIGHT COLUMN (Content) --- */}
        <div className="lg:col-span-5 h-auto lg:h-[600px] flex flex-col justify-center pl-0 lg:pl-6 rtl:lg:pl-0 rtl:lg:pr-6 order-1 lg:order-3 text-center lg:text-left rtl:lg:text-right mb-12 lg:mb-0">

          <h1 className="text-5xl lg:text-[5rem] font-bold text-primary dark:text-white tracking-wide uppercase leading-[0.9] mb-8 lg:mb-12">
            CRAFTED FOR THE BOLD. <br />
            <span className="text-secondary">WORN BY THE ICONIC.</span><br />
            {/* {t.title3} */}
          </h1>

          <div className="flex items-center justify-center lg:justify-start rtl:lg:justify-start gap-4 mb-12 lg:mb-20">
            <button
              onClick={() => setCurrentPage(Page.SHOP)}
              className="h-14 px-10 bg-primary dark:bg-white text-background dark:text-black rounded-full text-xs font-bold uppercase tracking-[0.2em] hover:bg-secondary/20 dark:hover:bg-gray-200 transition-colors shadow-lg"
            >
              {t.cta}
            </button>
            <button
              onClick={() => setCurrentPage(Page.SHOP)}
              className="w-14 h-14 rounded-full border border-border dark:border-white/20 text-primary dark:text-white flex items-center justify-center hover:bg-primary hover:text-background dark:hover:bg-white dark:hover:text-black hover:rotate-45 rtl:hover:-rotate-45 transition-all"
            >
              <ArrowUpRight className="w-5 h-5 rtl:scale-x-[-1]" />
            </button>

            <div className="h-14 w-20 bg-surface dark:bg-[#111] rounded-full ml-2 rtl:ml-0 rtl:mr-2 flex items-center justify-center border border-border dark:border-white/10 cursor-pointer group hover:bg-secondary/10 dark:hover:bg-[#222]">
              <Play className="w-5 h-5 text-primary dark:text-white fill-primary dark:fill-white group-hover:scale-110 transition-transform rtl:rotate-180" />
            </div>
          </div>

          <div className="space-y-6 w-full max-w-lg mx-auto lg:mx-0">
            {[
              { id: '01', text: t.feature1 },
              { id: '02', text: t.feature2 },
              { id: '03', text: t.feature3 }
            ].map((item) => (
              <div key={item.id} className="flex items-center justify-between group cursor-default border-b border-border dark:border-white/5 pb-4">
                <div className="flex items-center gap-6">
                  <span className="font-mono text-lg text-secondary group-hover:text-primary dark:group-hover:text-white transition-colors">{item.id}</span>
                  <span className="text-[10px] font-bold text-secondary uppercase tracking-[0.15em] group-hover:text-primary dark:group-hover:text-white transition-colors text-left rtl:text-right">{item.text}</span>
                </div>
                <span className="text-[9px] text-secondary font-mono">/2025</span>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};

export default Hero;