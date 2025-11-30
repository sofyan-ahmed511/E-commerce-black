
import React from 'react';
import { SectionId, Language } from '../types';
import { SKILLS, TRANSLATIONS } from '../constants';

interface SkillsProps {
  lang: Language;
}

const Skills: React.FC<SkillsProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang].skills;

  return (
    <section id={SectionId.SKILLS} className="py-32 bg-background border-t border-border">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        
        <div className="mb-20">
           <span className="font-mono text-xs text-secondary uppercase tracking-widest block mb-4">// {t.subtitle}</span>
           <h2 className="text-4xl md:text-6xl font-light text-primary dark:text-white whitespace-pre-line">{t.title}</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          
          <div className="col-span-1 md:col-span-2 p-8 bg-surface dark:bg-surface rounded-sm border border-border dark:border-white/5 flex flex-col justify-between min-h-[300px]">
            <p className="text-secondary font-mono text-sm uppercase">{t.philosophyTitle}</p>
            <p className="text-2xl text-primary dark:text-white font-light leading-normal">
              {t.philosophyDesc}
            </p>
          </div>

          <div className="col-span-1 p-8 bg-surface dark:bg-surface rounded-sm border border-border dark:border-white/5">
            <p className="text-secondary font-mono text-sm uppercase mb-8">{t.coreStack}</p>
            <ul className="space-y-4">
              {['React / Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'GraphQL'].map(item => (
                <li key={item} className="text-primary dark:text-white text-lg font-light pb-2 border-b border-border dark:border-white/5 last:border-0">{item}</li>
              ))}
            </ul>
          </div>

          <div className="col-span-1 md:col-span-1 p-8 bg-surfaceLight dark:bg-surfaceLight rounded-sm border border-border dark:border-white/5">
             <p className="text-secondary font-mono text-sm uppercase mb-8">{t.capabilities}</p>
             <div className="space-y-8">
               {SKILLS.map(skill => (
                 <div key={skill.name}>
                   <div className="flex justify-between mb-2">
                     <span className="text-primary dark:text-white text-sm">{skill.name}</span>
                   </div>
                   <div className="w-full bg-border dark:bg-white/10 h-[1px]">
                     <div className="bg-primary dark:bg-white h-[1px] transition-all duration-1000 rtl:origin-right" style={{ width: `${skill.level}%` }}></div>
                   </div>
                 </div>
               ))}
             </div>
          </div>

          <div className="col-span-1 md:col-span-2 lg:col-span-4 p-8 bg-surface dark:bg-surface rounded-sm border border-border dark:border-white/5 flex flex-wrap gap-x-12 gap-y-4 items-center justify-center">
            {['VS Code', 'Figma', 'Docker', 'AWS', 'Vercel', 'Git', 'Webpack', 'Jest', 'Cypress'].map(tool => (
              <span key={tool} className="text-secondary hover:text-primary dark:hover:text-white transition-colors cursor-default text-sm md:text-base font-mono uppercase tracking-wider">
                {tool}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Skills;
