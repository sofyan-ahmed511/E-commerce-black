
import React from 'react';
import { Atom, Instagram, Twitter, Linkedin, Facebook } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../constants';

interface FooterProps {
  lang: Language;
}

const Footer: React.FC<FooterProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];

  return (
    <footer className="bg-surface dark:bg-[#050505] pt-24 pb-12 border-t border-border dark:border-white/5">
       <div className="max-w-[1600px] mx-auto px-6 md:px-12">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
             
             {/* Brand Column */}
             <div className="space-y-6">
                <div className="flex items-center gap-2 text-primary dark:text-white">
                   <Atom size={24} />
                   <span className="font-bold tracking-widest text-lg">VEXON</span>
                </div>
                <p className="text-secondary text-sm leading-relaxed max-w-xs">
                   Engineered for clarity. Designed for life. VEXON represents the pinnacle of personal audio technology.
                </p>
                <div className="flex gap-4">
                   <a href="#" className="w-10 h-10 rounded-full border border-border dark:border-white/10 flex items-center justify-center text-primary dark:text-white hover:bg-primary hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors">
                      <Instagram size={18} />
                   </a>
                   <a href="#" className="w-10 h-10 rounded-full border border-border dark:border-white/10 flex items-center justify-center text-primary dark:text-white hover:bg-primary hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors">
                      <Twitter size={18} />
                   </a>
                   <a href="#" className="w-10 h-10 rounded-full border border-border dark:border-white/10 flex items-center justify-center text-primary dark:text-white hover:bg-primary hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors">
                      <Linkedin size={18} />
                   </a>
                </div>
             </div>

             {/* Links 1 */}
             <div>
                <h4 className="font-bold text-primary dark:text-white mb-6">Shop</h4>
                <ul className="space-y-4 text-sm text-secondary">
                   <li><a href="#" className="hover:text-primary dark:hover:text-white transition-colors">Headphones</a></li>
                   <li><a href="#" className="hover:text-primary dark:hover:text-white transition-colors">Earbuds</a></li>
                   <li><a href="#" className="hover:text-primary dark:hover:text-white transition-colors">Speakers</a></li>
                   <li><a href="#" className="hover:text-primary dark:hover:text-white transition-colors">Accessories</a></li>
                </ul>
             </div>

             {/* Links 2 */}
             <div>
                <h4 className="font-bold text-primary dark:text-white mb-6">Support</h4>
                <ul className="space-y-4 text-sm text-secondary">
                   <li><a href="#" className="hover:text-primary dark:hover:text-white transition-colors">Contact Us</a></li>
                   <li><a href="#" className="hover:text-primary dark:hover:text-white transition-colors">Shipping Policy</a></li>
                   <li><a href="#" className="hover:text-primary dark:hover:text-white transition-colors">Returns & Exchanges</a></li>
                   <li><a href="#" className="hover:text-primary dark:hover:text-white transition-colors">Warranty</a></li>
                </ul>
             </div>

             {/* Newsletter Mini */}
             <div>
                <h4 className="font-bold text-primary dark:text-white mb-6">Stay Updated</h4>
                <p className="text-secondary text-sm mb-4">Subscribe to receive updates, access to exclusive deals, and more.</p>
                <div className="flex gap-2">
                   <input type="email" placeholder="Email address" className="bg-background dark:bg-white/5 border border-border dark:border-white/10 rounded-lg px-4 py-2 text-sm w-full focus:outline-none focus:border-primary dark:focus:border-white" />
                   <button className="bg-primary dark:bg-white text-white dark:text-black px-4 py-2 rounded-lg text-sm font-bold uppercase">OK</button>
                </div>
             </div>

          </div>

          <div className="pt-8 border-t border-border dark:border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-secondary font-mono uppercase tracking-widest">
             <p>{t.contact.footer}</p>
             <div className="flex gap-8">
                <a href="#" className="hover:text-primary dark:hover:text-white">Privacy Policy</a>
                <a href="#" className="hover:text-primary dark:hover:text-white">Terms of Service</a>
             </div>
          </div>

       </div>
    </footer>
  );
};

export default Footer;
