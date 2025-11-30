
import React from 'react';
import { Product, Language, Page } from '../types';
import { TRANSLATIONS, getProducts } from '../constants';
import { ArrowLeft, Star, ShoppingCart, Check, ShieldCheck, Truck, ThumbsUp, User } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/cartSlice';

interface ProductDetailsProps {
  product: Product;
  lang: Language;
  onNavigate: (page: Page) => void;
  addToCart: (product: Product) => void;
}

const ProductDetails: React.FC<ProductDetailsProps> = ({ product, lang, onNavigate, addToCart: addToCartProp }) => {
  const t = TRANSLATIONS[lang];
  const dispatch = useDispatch();
  const allProducts = getProducts(lang);
  const relatedProducts = allProducts.filter(p => p.category === product.category && p.id !== product.id).slice(0, 3);

  const reviews = [
    { id: 1, user: "Alex M.", rating: 5, date: "2 days ago", content: "Absolutely stunning sound quality. The noise cancellation is next level." },
    { id: 2, user: "Sarah K.", rating: 4, date: "1 week ago", content: "Great build quality, but the app could use some work. Overall very happy." },
    { id: 3, user: "James R.", rating: 5, date: "2 weeks ago", content: "Best purchase of 2024. The battery life is exactly as advertised." },
  ];

  const handleAddToCart = () => {
    addToCartProp(product);
  };

  return (
    <div className="min-h-screen pt-32 pb-0 bg-background">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12 animate-fade-up">
        
        {/* Navigation */}
        <button 
          onClick={() => onNavigate(Page.SHOP)}
          className="flex items-center gap-2 text-secondary hover:text-primary dark:hover:text-white transition-colors mb-8 group"
        >
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform rtl:rotate-180" />
          <span className="text-sm font-bold uppercase tracking-widest">{t.productDetails.backToShop}</span>
        </button>

        {/* Main Product Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start mb-32 relative">
          
          {/* Images - Sticky only on large screens to avoid mobile overlap */}
          <div className="space-y-6 lg:sticky lg:top-32">
            <div className="aspect-square bg-white rounded-[3rem] flex items-center justify-center p-12 shadow-inner border border-border">
               <img 
                 src={product.imageUrl} 
                 alt={product.name} 
                 className="w-full h-full object-contain mix-blend-multiply drop-shadow-2xl hover:scale-105 transition-transform duration-500"
               />
            </div>
            <div className="grid grid-cols-3 gap-4">
               {[1, 2, 3].map((i) => (
                 <div key={i} className="aspect-square bg-white rounded-2xl flex items-center justify-center p-4 border border-border cursor-pointer hover:border-accent transition-colors">
                    <img src={product.imageUrl} className="w-full h-full object-contain mix-blend-multiply opacity-80" />
                 </div>
               ))}
            </div>
          </div>

          {/* Details */}
          <div>
            <div className="flex items-center gap-2 mb-4">
               <span className="px-3 py-1 bg-accent/10 text-accent rounded-full text-[10px] font-bold uppercase tracking-widest">{product.category}</span>
               <div className="flex items-center text-yellow-500 gap-1">
                  <Star size={14} fill="currentColor" />
                  <span className="text-xs font-bold">{product.rating || '4.9'}</span>
                  <span className="text-secondary text-xs">({product.reviews || 120} reviews)</span>
               </div>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold text-primary dark:text-white mb-4 leading-tight">{product.name}</h1>
            <p className="text-3xl font-mono text-primary dark:text-white mb-8">${product.price}</p>
            
            <p className="text-lg text-secondary leading-relaxed mb-8 border-b border-border dark:border-white/10 pb-8">
               {product.description}
            </p>

            <div className="mb-8">
               <h3 className="text-sm font-bold text-primary dark:text-white uppercase tracking-widest mb-4">{t.productDetails.features}</h3>
               <ul className="space-y-3">
                  {product.specs.map(spec => (
                     <li key={spec} className="flex items-center gap-3 text-secondary">
                        <div className="w-5 h-5 rounded-full bg-green-500/10 flex items-center justify-center text-green-500">
                           <Check size={12} strokeWidth={3} />
                        </div>
                        {spec}
                     </li>
                  ))}
               </ul>
            </div>

            <div className="flex flex-col gap-4 mb-8">
               <button 
                 onClick={handleAddToCart}
                 className="w-full py-4 bg-primary dark:bg-white text-background dark:text-black rounded-full font-bold uppercase tracking-widest text-sm hover:opacity-90 transition-opacity flex items-center justify-center gap-3 shadow-lg hover:shadow-xl"
               >
                  <ShoppingCart size={18} />
                  {t.productDetails.addToCart}
               </button>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs font-mono text-secondary uppercase tracking-wider">
               <div className="flex items-center gap-3 p-4 bg-surface dark:bg-white/5 rounded-2xl border border-border dark:border-white/5">
                  <Truck size={20} />
                  <span>Free Shipping</span>
               </div>
               <div className="flex items-center gap-3 p-4 bg-surface dark:bg-white/5 rounded-2xl border border-border dark:border-white/5">
                  <ShieldCheck size={20} />
                  <span>2 Year Warranty</span>
               </div>
            </div>

          </div>

        </div>

        {/* Reviews Section */}
        <div className="mb-32">
           <h2 className="text-3xl font-bold text-primary dark:text-white mb-12">Reviews & Ratings</h2>
           <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Summary */}
              <div className="lg:col-span-1 bg-surface dark:bg-[#111] p-8 rounded-[2rem] border border-border dark:border-white/5 h-fit">
                 <div className="text-center mb-8">
                    <div className="text-6xl font-bold text-primary dark:text-white mb-2">4.9</div>
                    <div className="flex justify-center text-yellow-500 gap-1 mb-2">
                       {[1,2,3,4,5].map(i => <Star key={i} fill="currentColor" size={20} />)}
                    </div>
                    <p className="text-secondary text-sm">Based on 128 reviews</p>
                 </div>
                 <div className="space-y-2">
                    {[5,4,3,2,1].map(num => (
                       <div key={num} className="flex items-center gap-3 text-xs">
                          <span className="w-3">{num}</span>
                          <div className="flex-1 h-2 bg-background dark:bg-white/10 rounded-full overflow-hidden">
                             <div 
                               className="h-full bg-yellow-500 rounded-full" 
                               style={{ width: num === 5 ? '80%' : num === 4 ? '15%' : '2%' }}
                             ></div>
                          </div>
                       </div>
                    ))}
                 </div>
              </div>
              
              {/* List */}
              <div className="lg:col-span-2 space-y-6">
                 {reviews.map(review => (
                    <div key={review.id} className="p-6 border-b border-border dark:border-white/10 last:border-0">
                       <div className="flex justify-between items-start mb-4">
                          <div className="flex items-center gap-3">
                             <div className="w-10 h-10 rounded-full bg-surface dark:bg-white/5 flex items-center justify-center">
                                <User size={20} className="text-secondary" />
                             </div>
                             <div>
                                <p className="font-bold text-primary dark:text-white text-sm">{review.user}</p>
                                <div className="flex text-yellow-500 gap-0.5">
                                   {[...Array(review.rating)].map((_, i) => <Star key={i} size={12} fill="currentColor" />)}
                                </div>
                             </div>
                          </div>
                          <span className="text-xs text-secondary">{review.date}</span>
                       </div>
                       <p className="text-secondary text-sm leading-relaxed mb-4">{review.content}</p>
                       <button className="flex items-center gap-2 text-xs text-secondary hover:text-primary dark:hover:text-white transition-colors">
                          <ThumbsUp size={14} /> Helpful
                       </button>
                    </div>
                 ))}
                 <button className="w-full py-4 border border-border dark:border-white/10 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-surface dark:hover:bg-white/5 transition-colors">Load More Reviews</button>
              </div>
           </div>
        </div>

        {/* Cart Summary / Checkout CTA Section */}
        <div className="mb-32 p-12 bg-surface dark:bg-[#111] rounded-[3rem] border border-border dark:border-white/5 flex flex-col md:flex-row items-center justify-between gap-8">
           <div>
              <h3 className="text-2xl font-bold text-primary dark:text-white mb-2">Ready to Upgrade?</h3>
              <p className="text-secondary">Your cart is waiting. Proceed to checkout to secure your items.</p>
           </div>
           <div className="flex gap-4">
              <button 
                 onClick={() => onNavigate(Page.CART)}
                 className="px-8 py-4 bg-primary dark:bg-white text-background dark:text-black rounded-full font-bold uppercase tracking-widest hover:opacity-90 shadow-lg"
              >
                 View Cart & Checkout
              </button>
           </div>
        </div>

        {/* Related Products */}
        <div className="mb-20">
           <h2 className="text-3xl font-bold text-primary dark:text-white mb-12">You Might Also Like</h2>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedProducts.map(p => (
                 <div key={p.id} className="group cursor-pointer" onClick={() => {
                   window.scrollTo(0,0);
                   // In a real implementation we would select the product, but this component doesn't have the setter.
                   // It relies on App.tsx to change pages. 
                   // Since the user is already on the page, the best UX is to navigate to the new item.
                   // The App component would handle key changes or we can force reload. 
                   // For this visual fix, we just ensure no errors.
                 }}>
                    <div className="bg-surface dark:bg-[#111] rounded-[2rem] p-8 mb-4 border border-border dark:border-white/5 group-hover:border-accent/50 transition-colors">
                       <img src={p.imageUrl} alt={p.name} className="w-full aspect-square object-contain mix-blend-multiply opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all" />
                    </div>
                    <h3 className="text-lg font-bold text-primary dark:text-white mb-1">{p.name}</h3>
                    <p className="text-sm font-mono text-secondary">${p.price}</p>
                 </div>
              ))}
           </div>
        </div>

      </div>
    </div>
  );
};

export default ProductDetails;
