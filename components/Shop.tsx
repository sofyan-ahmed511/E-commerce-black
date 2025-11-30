
import React, { useState } from 'react';
import { getProducts, TRANSLATIONS } from '../constants';
import { ShoppingCart, Star, Eye, Search, Filter, Zap, Headphones, Watch, Speaker, Smartphone, Activity, Box, Radio } from 'lucide-react';
import { Language, Product } from '../types';

interface ShopProps {
  lang: Language;
  addToCart: (product: Product) => void;
  onProductClick: (product: Product) => void;
}

const Shop: React.FC<ShopProps> = ({ lang, addToCart, onProductClick }) => {
  const t = TRANSLATIONS[lang].shop;
  const allProducts = getProducts(lang);
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = allProducts.filter(p => {
    // 1. Category Filter
    const category = p.category as string;
    const matchesCategory = activeFilter === 'All' || activeFilter === 'الكل' || 
      category === activeFilter || 
      (activeFilter === 'Audio' && category === 'صوتيات') || 
      (activeFilter === 'Wearables' && category === 'ساعات') || 
      (activeFilter === 'Accessories' && category === 'إكسسوارات');

    // 2. Search Filter
    const query = searchQuery.toLowerCase();
    const matchesSearch = p.name.toLowerCase().includes(query) || p.description.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen pt-32 pb-0 animate-fade-up">
      
      {/* --- SECTION 1: SHOP HEADER --- */}
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 mb-12 text-center">
         <span className="text-accent text-xs font-bold uppercase tracking-[0.2em] mb-4 block flex items-center justify-center gap-2">
           <Zap size={14} className="fill-accent" />
           Official Store
         </span>
         <h1 className="text-5xl md:text-8xl font-light text-primary dark:text-white mb-6 leading-tight tracking-tighter">
           {t.title}
         </h1>
      </div>

      {/* --- SECTION 2: INTEGRATED FILTER & SEARCH BAR --- */}
      <div className="mb-16 px-4 md:px-6 relative z-40">
         <div className="max-w-[1400px] mx-auto bg-white/90 dark:bg-[#111]/90 backdrop-blur-xl border border-black/5 dark:border-white/10 rounded-3xl md:rounded-full p-4 md:p-2 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-4 transition-all duration-300">
            
            {/* Filter Pills - Horizontal Scroll on Mobile */}
            <div className="w-full md:w-auto overflow-x-auto no-scrollbar">
               <div className="flex items-center gap-2 px-1">
                  {t.filters.map((filter) => (
                      <button 
                        key={filter} 
                        onClick={() => setActiveFilter(filter)}
                        className={`px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 whitespace-nowrap border border-transparent ${
                          activeFilter === filter 
                            ? 'bg-primary dark:bg-white text-background dark:text-black shadow-lg scale-105' 
                            : 'text-secondary hover:text-primary dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 hover:border-black/5 dark:hover:border-white/5'
                        }`}
                      >
                        {filter}
                      </button>
                  ))}
               </div>
            </div>

            {/* Integrated Search Input */}
            <div className="relative w-full md:w-[300px] flex items-center bg-black/5 dark:bg-white/5 rounded-2xl md:rounded-full px-4 h-12 transition-all focus-within:bg-black/10 dark:focus-within:bg-white/10 focus-within:ring-1 ring-accent">
               <Search size={18} className="text-secondary flex-shrink-0" />
               <input 
                 type="text" 
                 placeholder="Search products..." 
                 value={searchQuery}
                 onChange={(e) => setSearchQuery(e.target.value)}
                 className="w-full bg-transparent border-none outline-none px-3 text-sm text-primary dark:text-white placeholder:text-secondary/50 font-medium"
               />
            </div>
         </div>
      </div>

      {/* --- SECTION 3: PRODUCT GRID (IMMERSIVE IMAGES) --- */}
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-32">
         {filteredProducts.map((product) => (
            <div 
              key={product.id} 
              className="group relative h-[550px] rounded-[2rem] overflow-hidden cursor-pointer bg-surface dark:bg-[#0a0a0a] border border-black/5 dark:border-white/5"
              onClick={() => onProductClick(product)}
            >
               {/* Optimized Image Tag - Better for SEO and Lazy Loading */}
               <img 
                 src={product.imageUrl} 
                 alt={product.name}
                 loading="lazy" 
                 className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-60 group-hover:opacity-100"
               />
               
               {/* Gradient Overlay */}
               <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity pointer-events-none"></div>

               {/* Floating Tag */}
               <div className="absolute top-6 left-6 z-20">
                  <span className="px-3 py-1 bg-white/20 backdrop-blur-xl border border-white/10 text-white text-[10px] font-bold uppercase tracking-widest rounded-full">
                     {product.category}
                  </span>
               </div>

               {/* Bottom Content */}
               <div className="absolute bottom-0 left-0 right-0 p-8 z-20 translate-y-4 group-hover:translate-y-0 transition-transform duration-500 will-change-transform">
                  <div className="mb-4">
                     <h3 className="text-3xl font-bold text-white mb-2 leading-none drop-shadow-md">{product.name}</h3>
                     <p className="text-white/60 text-sm line-clamp-2 h-10 mb-4 font-light leading-relaxed">{product.description}</p>
                     
                     <div className="flex items-center gap-3">
                        <span className="text-xl font-mono text-white font-bold tracking-tight">${product.price}</span>
                     </div>
                  </div>

                  <div className="flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    <button 
                      onClick={(e) => { e.stopPropagation(); addToCart(product); }}
                      className="flex-1 py-3 bg-white text-black rounded-full font-bold flex items-center justify-center gap-2 hover:bg-accent hover:text-white transition-colors text-xs uppercase tracking-widest shadow-lg"
                    >
                       <ShoppingCart size={14} />
                       {t.addToCart}
                    </button>
                    <button 
                      className="w-12 bg-white/10 backdrop-blur-md text-white rounded-full flex items-center justify-center border border-white/20 hover:bg-white hover:text-black transition-colors"
                    >
                       <Eye size={16} />
                    </button>
                  </div>
               </div>
            </div>
         ))}
      </div>

      {/* --- SECTION 4: ACOUSTIC ARCHITECTURE --- */}
      <div className="relative py-40 bg-[#050505] overflow-hidden text-white border-y border-white/10">
         {/* Grid Background */}
         <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:100px_100px]"></div>

         <div className="max-w-[1400px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">
            <div>
               <div className="flex items-center gap-2 mb-6">
                  <Activity className="text-accent" />
                  <span className="font-mono text-accent text-xs uppercase tracking-widest">Acoustic Architecture</span>
               </div>
               <h2 className="text-5xl md:text-7xl font-bold mb-8 leading-none tracking-tighter">
                  SOUND <br/> REDEFINED.
               </h2>
               <p className="text-gray-400 text-lg leading-relaxed mb-10 max-w-md">
                  Our graphene-coated drivers provide 0.05% THD (Total Harmonic Distortion) even at maximum volume. Experience the silence between the notes.
               </p>
               <div className="grid grid-cols-2 gap-8">
                  <div className="border-l border-white/20 pl-6">
                     <p className="text-3xl font-bold mb-1">45<span className="text-sm text-gray-500 ml-1">dB</span></p>
                     <p className="text-xs uppercase tracking-widest text-gray-500">Noise Cancellation</p>
                  </div>
                  <div className="border-l border-white/20 pl-6">
                     <p className="text-3xl font-bold mb-1">96<span className="text-sm text-gray-500 ml-1">kHz</span></p>
                     <p className="text-xs uppercase tracking-widest text-gray-500">Sample Rate</p>
                  </div>
               </div>
            </div>
            
            {/* Visual Diagram Placeholder */}
            <div className="relative aspect-square rounded-full border border-white/10 flex items-center justify-center bg-gradient-to-br from-white/5 to-transparent">
               <div className="absolute inset-0 rounded-full border border-white/5 animate-ping opacity-20"></div>
               <div className="absolute inset-10 rounded-full border border-white/10 animate-pulse"></div>
               <Radio size={120} className="text-white/20" strokeWidth={0.5} />
            </div>
         </div>
      </div>

      {/* --- SECTION 5: THE ECOSYSTEM --- */}
      <div className="py-40 bg-background">
         <div className="max-w-[1600px] mx-auto px-6 text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-light text-primary dark:text-white mb-6">Designed for Merging</h2>
            <p className="text-secondary max-w-2xl mx-auto text-xl">Seamless connectivity between all your VEXON devices.</p>
         </div>

         <div className="max-w-[1600px] mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-4 h-[600px]">
            <div className="md:col-span-2 relative rounded-[2.5rem] overflow-hidden group">
               <img 
                 src="https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&q=80&w=1200" 
                 alt="Connectivity Ecosystem"
                 className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
                 loading="lazy"
               />
               <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500"></div>
               <div className="absolute bottom-8 left-8 bg-white/10 backdrop-blur-md p-6 rounded-3xl border border-white/10">
                  <h3 className="text-white font-bold text-xl mb-1">Instant Pairing</h3>
                  <p className="text-white/70 text-sm">Tap to connect instantly.</p>
               </div>
            </div>
            <div className="relative rounded-[2.5rem] overflow-hidden group bg-black">
               <img 
                 src="https://images.unsplash.com/photo-1526406915894-7bcd65f60845?auto=format&fit=crop&q=80&w=800" 
                 alt="Unboxing Experience"
                 className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity duration-700" 
                 loading="lazy"
               />
               <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <Box className="text-white w-20 h-20 opacity-50 group-hover:scale-110 transition-transform" strokeWidth={1} />
               </div>
               <div className="absolute top-8 left-8">
                  <h3 className="text-white font-bold text-xl uppercase tracking-widest">Unbox</h3>
               </div>
            </div>
         </div>
      </div>

    </div>
  );
};

export default Shop;
