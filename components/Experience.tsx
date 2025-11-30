
import React from 'react';
import { SectionId, Language } from '../types';
import { getExperiences, TRANSLATIONS } from '../constants';

interface ExperienceProps {
  lang: Language;
}

const Experience: React.FC<ExperienceProps> = ({ lang }) => {
  const experiences = getExperiences(lang);
  const t = TRANSLATIONS[lang].experience;

  return (
    <section id={SectionId.EXPERIENCE} className="py-32 bg-background border-t border-border dark:border-white/5">
      <div className="max-w-[1000px] mx-auto px-6 md:px-12">
        
        <div className="text-center mb-20">
          <span className="text-accent text-xs font-bold uppercase tracking-widest mb-2 block">History</span>
          <h2 className="text-4xl md:text-5xl font-light text-primary dark:text-white">{t.title}</h2>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-border dark:bg-white/10 -translate-x-1/2 hidden md:block"></div>

          <div className="space-y-16">
            {experiences.map((exp, index) => (
              <div key={exp.id} className={`group relative grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center ${index % 2 === 0 ? 'text-left md:text-right' : 'text-left'}`}>
                
                {/* Content Left (for even items) */}
                <div className={`md:order-1 ${index % 2 === 0 ? '' : 'md:col-start-2'}`}>
                  <span className="font-mono text-accent text-sm font-bold mb-2 block">{exp.period}</span>
                  <h3 className="text-2xl text-primary dark:text-white font-bold mb-2">{exp.company}</h3>
                  <h4 className="text-sm font-mono text-secondary uppercase tracking-widest mb-4">{exp.role}</h4>
                  <p className="text-secondary leading-relaxed">
                     {exp.description[0]}
                  </p>
                </div>

                {/* Dot */}
                <div className="absolute left-0 md:left-1/2 top-0 w-4 h-4 rounded-full bg-background border-4 border-primary dark:border-white -translate-x-[5px] md:-translate-x-1/2 md:translate-y-1.5 z-10 hidden md:block"></div>

                {/* Empty Side (for spacing) */}
                <div className={`hidden md:block md:order-2 ${index % 2 === 0 ? 'md:col-start-2' : 'md:col-start-1 md:order-1'}`}></div>

              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Experience;
