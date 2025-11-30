
import React from 'react';
import { SectionId, Language } from '../types';
import { ArrowRight, Mail } from 'lucide-react';
import { TRANSLATIONS } from '../constants';

interface ContactProps {
  lang: Language;
}

const Contact: React.FC<ContactProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang].contact;

  return (
    <section id={SectionId.CONTACT} className="py-32 bg-background relative border-t border-border dark:border-white/5 overflow-hidden">
      
      {/* Decorative BG */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-[800px] mx-auto px-6 text-center relative z-10">
        
        <div className="w-16 h-16 bg-surface dark:bg-white/5 rounded-full flex items-center justify-center mx-auto mb-8 text-primary dark:text-white">
           <Mail size={32} />
        </div>

        <h2 className="text-5xl md:text-7xl font-light text-primary dark:text-white mb-6 leading-tight tracking-tight">
          {t.title1} <br/>
          <span className="font-bold">{t.title2}</span>
        </h2>

        <p className="text-secondary text-lg mb-12 max-w-lg mx-auto">
           {lang === 'en' ? 'Be the first to know about new drops, exclusive collaborations, and behind-the-scenes content.' : 'كن أول من يعرف عن الإصدارات الجديدة، التعاونات الحصرية، ومحتوى خلف الكواليس.'}
        </p>
        
        <form className="max-w-md mx-auto relative group">
           <input 
             type="email" 
             placeholder={t.emailPlaceholder}
             className="w-full bg-surface dark:bg-white/5 border border-border dark:border-white/10 rounded-full py-4 pl-6 pr-16 text-primary dark:text-white focus:outline-none focus:border-primary dark:focus:border-white transition-all placeholder:text-secondary/50"
           />
           <button className="absolute right-2 top-2 bottom-2 w-12 bg-primary dark:bg-white text-background dark:text-black rounded-full flex items-center justify-center hover:scale-105 transition-transform">
             <ArrowRight size={20} className="rtl:rotate-180" />
           </button>
        </form>

      </div>
    </section>
  );
};

export default Contact;
