
import React from 'react';
import { CreditCard, Package } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../constants';

interface OrderNowProps {
  lang: Language;
}

const OrderNow: React.FC<OrderNowProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang].order;

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 md:px-12 max-w-[1200px] mx-auto animate-fade-up">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Form Section */}
        <div className="lg:col-span-7">
          <h2 className="text-3xl font-bold text-primary dark:text-white mb-8">{t.checkout}</h2>
          
          <div className="space-y-8">
             {/* Shipping */}
             <div className="bg-surface dark:bg-[#111] p-8 rounded-3xl border border-border dark:border-white/5">
                <div className="flex items-center gap-4 mb-6">
                   <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center text-accent">
                      <Package size={20} />
                   </div>
                   <h3 className="text-xl font-semibold text-primary dark:text-white">{t.shipping}</h3>
                </div>
                <div className="grid grid-cols-2 gap-6">
                   <div className="col-span-2 md:col-span-1">
                      <label className="block text-xs font-mono text-secondary uppercase mb-2">{t.firstName}</label>
                      <input type="text" className="w-full bg-background dark:bg-black border border-border rounded-xl px-4 py-3 text-primary dark:text-white focus:border-accent outline-none transition-colors" />
                   </div>
                   <div className="col-span-2 md:col-span-1">
                      <label className="block text-xs font-mono text-secondary uppercase mb-2">{t.lastName}</label>
                      <input type="text" className="w-full bg-background dark:bg-black border border-border rounded-xl px-4 py-3 text-primary dark:text-white focus:border-accent outline-none transition-colors" />
                   </div>
                   <div className="col-span-2">
                      <label className="block text-xs font-mono text-secondary uppercase mb-2">{t.address}</label>
                      <input type="text" className="w-full bg-background dark:bg-black border border-border rounded-xl px-4 py-3 text-primary dark:text-white focus:border-accent outline-none transition-colors" />
                   </div>
                </div>
             </div>

             {/* Payment */}
             <div className="bg-surface dark:bg-[#111] p-8 rounded-3xl border border-border dark:border-white/5">
                <div className="flex items-center gap-4 mb-6">
                   <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center text-accent">
                      <CreditCard size={20} />
                   </div>
                   <h3 className="text-xl font-semibold text-primary dark:text-white">{t.payment}</h3>
                </div>
                <div className="space-y-6">
                   <div>
                      <label className="block text-xs font-mono text-secondary uppercase mb-2">{t.cardNumber}</label>
                      <input type="text" placeholder="0000 0000 0000 0000" className="w-full bg-background dark:bg-black border border-border rounded-xl px-4 py-3 text-primary dark:text-white focus:border-accent outline-none transition-colors font-mono" />
                   </div>
                   <div className="grid grid-cols-2 gap-6">
                      <div>
                         <label className="block text-xs font-mono text-secondary uppercase mb-2">{t.expiry}</label>
                         <input type="text" placeholder="MM/YY" className="w-full bg-background dark:bg-black border border-border rounded-xl px-4 py-3 text-primary dark:text-white focus:border-accent outline-none transition-colors font-mono" />
                      </div>
                      <div>
                         <label className="block text-xs font-mono text-secondary uppercase mb-2">{t.cvc}</label>
                         <input type="text" placeholder="123" className="w-full bg-background dark:bg-black border border-border rounded-xl px-4 py-3 text-primary dark:text-white focus:border-accent outline-none transition-colors font-mono" />
                      </div>
                   </div>
                </div>
             </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-5">
           <div className="bg-surface dark:bg-[#111] p-8 rounded-3xl border border-border dark:border-white/5 sticky top-32">
              <h3 className="text-xl font-semibold text-primary dark:text-white mb-6">{t.summary}</h3>
              
              <div className="space-y-4 mb-8">
                 <div className="flex gap-4 items-center pb-4 border-b border-border/50">
                    <div className="w-16 h-16 bg-white dark:bg-black rounded-lg flex items-center justify-center">
                       <img src="https://images.unsplash.com/photo-1600080972464-8e5d35f63d89?auto=format&fit=crop&w=100" alt="Item" className="w-12" />
                    </div>
                    <div className="flex-1">
                       <h4 className="text-sm font-bold text-primary dark:text-white">VEXON ONE</h4>
                       <p className="text-xs text-secondary">Qty: 1</p>
                    </div>
                    <p className="font-mono text-primary dark:text-white">$499</p>
                 </div>
              </div>

              <div className="space-y-3 mb-8 text-sm">
                 <div className="flex justify-between text-secondary">
                    <span>{t.subtotal}</span>
                    <span>$499.00</span>
                 </div>
                 <div className="flex justify-between text-secondary">
                    <span>Shipping</span>
                    <span>Free</span>
                 </div>
                 <div className="flex justify-between text-primary dark:text-white font-bold text-lg pt-4 border-t border-border/50">
                    <span>{t.total}</span>
                    <span>$499.00</span>
                 </div>
              </div>

              <button className="w-full py-4 bg-primary dark:bg-white text-background dark:text-black rounded-xl font-bold text-lg hover:opacity-90 transition-opacity shadow-lg">
                 {t.placeOrder}
              </button>
           </div>
        </div>

      </div>
    </div>
  );
};

export default OrderNow;
