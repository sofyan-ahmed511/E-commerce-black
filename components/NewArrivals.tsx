import React, { useRef } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, ShoppingBag, Eye } from 'lucide-react';
import { Language, Page, Product } from '../types';
import { getProducts } from '../constants';

interface NewArrivalsProps {
  lang: Language;
  onNavigate: (page: Page) => void;
  onProductClick: (product: Product) => void;
}

const NewArrivals: React.FC<NewArrivalsProps> = ({ lang, onNavigate, onProductClick }) => {
  const products = getProducts(lang).slice(0, 5); // Show top 5
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 400;
      const multiplier = lang === 'ar' ? -1 : 1;
      scrollRef.current.scrollBy({
        left: (direction === 'left' ? -scrollAmount : scrollAmount) * multiplier,
        behavior: 'smooth'
      });
    }
  };

  const handleProductClick = (product: Product) => {
    onProductClick(product);
  };

  return (
    <section className="py-24 bg-background border-t border-border dark:border-white/5 overflow-hidden">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="flex justify-between items-end mb-16">
           <div className="animate-fade-up">
              <span className="text-accent text-xs font-bold uppercase tracking-[0.2em] mb-3 block">Fresh Drops</span>
              <h2 className="text-4xl md:text-6xl font-light text-primary dark:text-white leading-tight">
                New Arrivals
              </h2>
           </div>
           
           <div className="flex gap-4">
              <button 
                onClick={() => scroll('left')} 
                className="w-14 h-14 rounded-full border border-border dark:border-white/10 flex items-center justify-center text-primary dark:text-white hover:bg-primary hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-300 group"
                aria-label="Scroll Left"
              >
                <ChevronLeft size={24} className="rtl:rotate-180 group-hover:-translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={() => scroll('right')} 
                className="w-14 h-14 rounded-full border border-border dark:border-white/10 flex items-center justify-center text-primary dark:text-white hover:bg-primary hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-300 group"
                aria-label="Scroll Right"
              >
                <ChevronRight size={24} className="rtl:rotate-180 group-hover:translate-x-1 transition-transform" />
              </button>
           </div>
        </div>

        {/* Carousel Container */}
        <div 
          ref={scrollRef}
          className="flex gap-8 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-12 -mx-6 px-6 md:px-0 md:mx-0"
        >
           {products.map((product, index) => (
             <div 
               key={product.id} 
               onClick={() => handleProductClick(product)}
               className="group relative min-w-[300px] md:min-w-[400px] h-[550px] rounded-[2.5rem] overflow-hidden snap-center cursor-pointer border border-border dark:border-white/5 bg-surface dark:bg-[#111]"
             >
                {/* Background Image with Zoom Effect */}
                <img 
                  src={product.imageUrl} 
                  alt={product.name}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-110 group-hover:blur-sm"
                />

                {/* Dark Overlay on Hover */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 backdrop-blur-[2px]"></div>

                {/* Always Visible Tag */}
                <div className="absolute top-6 left-6 z-20">
                   <span className="px-4 py-2 bg-white/90 dark:bg-black/80 backdrop-blur-md text-primary dark:text-white text-[10px] font-bold uppercase tracking-widest rounded-full shadow-lg">
                      {product.category}
                   </span>
                </div>

                {/* Hover Reveal Content */}
                <div className="absolute inset-0 flex flex-col justify-center items-center text-center p-8 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-8 group-hover:translate-y-0 z-20">
                   <h3 className="text-3xl font-bold text-white mb-2 drop-shadow-md">{product.name}</h3>
                   <p className="text-white/80 font-mono text-sm mb-8">${product.price}</p>
                   
                   <div className="flex gap-4">
                      <button className="h-12 px-8 bg-white text-black rounded-full text-xs font-bold uppercase tracking-widest hover:bg-accent hover:text-white transition-colors flex items-center gap-2">
                        <span>View Details</span>
                        <Eye size={16} />
                      </button>
                   </div>
                </div>

                {/* Default Bottom Info (Hidden on Hover) */}
                <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 to-transparent opacity-100 group-hover:opacity-0 transition-opacity duration-300">
                   <h3 className="text-xl font-bold text-white mb-1 drop-shadow-md">{product.name}</h3>
                   <p className="text-white/90 font-mono text-sm shadow-black drop-shadow-sm">${product.price}</p>
                </div>

             </div>
           ))}
           
           {/* View All Card */}
           <div 
             onClick={() => onNavigate(Page.SHOP)}
             className="min-w-[200px] md:min-w-[250px] h-[550px] rounded-[2.5rem] flex flex-col items-center justify-center gap-4 bg-surface dark:bg-white/5 border border-border dark:border-white/5 snap-center cursor-pointer group hover:bg-primary dark:hover:bg-white transition-colors"
           >
              <div className="w-16 h-16 rounded-full border border-primary dark:border-white text-primary dark:text-white flex items-center justify-center group-hover:border-transparent group-hover:bg-white dark:group-hover:bg-black group-hover:text-black dark:group-hover:text-white transition-all">
                <ArrowRight size={24} className="rtl:rotate-180" />
              </div>
              <span className="text-sm font-bold uppercase tracking-widest text-primary dark:text-white group-hover:text-white dark:group-hover:text-black">View All</span>
           </div>
        </div>

      </div>
    </section>
  );
};

export default NewArrivals;