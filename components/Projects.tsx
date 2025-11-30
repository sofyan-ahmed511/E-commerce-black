
import React, { useRef } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { SectionId, Language } from '../types';
import { getProjects, TRANSLATIONS } from '../constants';

interface ProjectsProps {
  lang: Language;
}

const Projects: React.FC<ProjectsProps> = ({ lang }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const t = TRANSLATIONS[lang].projects;
  const projects = getProjects(lang);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 600;
      const multiplier = lang === 'ar' ? -1 : 1;
      scrollRef.current.scrollBy({
        left: (direction === 'left' ? -scrollAmount : scrollAmount) * multiplier,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id={SectionId.PROJECTS} className="py-24 bg-background border-t border-border dark:border-white/5 relative">
      <div className="px-6 md:px-12 max-w-[1600px] mx-auto">
        
        <div className="flex justify-between items-end mb-12">
          <div>
             <span className="text-accent text-xs font-bold uppercase tracking-widest mb-2 block">{t.subtitle}</span>
             <h2 className="text-4xl md:text-5xl font-light text-primary dark:text-white whitespace-pre-line">{t.title}</h2>
          </div>
          
          <div className="flex gap-4">
            <button onClick={() => scroll('left')} className="w-12 h-12 rounded-full border border-border dark:border-white/10 flex items-center justify-center text-primary dark:text-white hover:bg-surface dark:hover:bg-white/5 transition-colors">
               <ChevronLeft size={20} className="rtl:rotate-180" />
            </button>
            <button onClick={() => scroll('right')} className="w-12 h-12 rounded-full border border-border dark:border-white/10 flex items-center justify-center text-primary dark:text-white hover:bg-surface dark:hover:bg-white/5 transition-colors">
               <ChevronRight size={20} className="rtl:rotate-180" />
            </button>
          </div>
        </div>

        {/* Carousel Container */}
        <div 
          ref={scrollRef}
          className="flex gap-8 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-8"
        >
          {projects.map((project, index) => (
            <div 
              key={project.id} 
              className="min-w-[85vw] md:min-w-[650px] snap-center group relative bg-surface dark:bg-[#080808] rounded-[2.5rem] overflow-hidden border border-border dark:border-white/5"
            >
               {/* Image Area */}
               <div className="relative aspect-[21/9] w-full overflow-hidden">
                 <div className="absolute inset-0 bg-black/20 z-10 group-hover:bg-black/10 transition-colors"></div>
                 <img 
                   src={project.imageUrl} 
                   alt={project.title} 
                   className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                 />
                 <div className="absolute top-6 left-6 z-20">
                    <span className="px-3 py-1 bg-white/90 dark:bg-black/90 backdrop-blur text-black dark:text-white text-[10px] font-bold uppercase tracking-widest rounded-full">
                       {project.category}
                    </span>
                 </div>
               </div>

               {/* Content Area */}
               <div className="p-8 md:p-10 flex flex-col md:flex-row justify-between items-end gap-6">
                 <div className="flex-1">
                    <h3 className="text-3xl font-bold text-primary dark:text-white mb-3">{project.title}</h3>
                    <p className="text-secondary text-sm leading-relaxed max-w-md">{project.description}</p>
                 </div>
                 
                 <button className="flex items-center gap-2 px-6 py-3 bg-primary dark:bg-white text-background dark:text-black rounded-full text-xs font-bold uppercase tracking-widest hover:opacity-90 transition-opacity whitespace-nowrap">
                    Shop Collection
                    <ArrowUpRight size={16} className="rtl:scale-x-[-1]" />
                 </button>
               </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;
