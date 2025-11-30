import React from 'react';
import { Page } from '../types';
import { TRANSLATIONS } from '../constants';
import { Trash2, Plus, Minus, ArrowRight } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store/store';
import { removeFromCart, updateQuantity } from '../store/cartSlice';

interface CartProps {
  onNavigate: (page: Page) => void;
}

const Cart: React.FC<CartProps> = ({ onNavigate }) => {
  const dispatch = useDispatch();
  const { items } = useSelector((state: RootState) => state.cart);
  const lang = useSelector((state: RootState) => state.ui.language);
  const t = TRANSLATIONS[lang].cart;
  
  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const isEmpty = items.length === 0;

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 md:px-12 max-w-[1200px] mx-auto animate-fade-up">
      <h1 className="text-4xl font-light text-primary dark:text-white mb-12">{t.title}</h1>

      {isEmpty ? (
        <div className="text-center py-20 bg-surface dark:bg-[#111] rounded-3xl border border-border dark:border-white/5">
          <p className="text-secondary text-lg mb-8">{t.empty}</p>
          <button 
            onClick={() => onNavigate(Page.SHOP)}
            className="px-8 py-3 bg-primary dark:bg-white text-background dark:text-black rounded-full font-bold uppercase tracking-widest hover:opacity-90 transition-opacity"
          >
            {t.shopNow}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          <div className="lg:col-span-8 space-y-6">
            {items.map(item => (
              <div key={item.id} className="flex gap-6 p-6 bg-surface dark:bg-[#111] rounded-3xl border border-border dark:border-white/5 items-center">
                <div className="w-24 h-24 bg-white dark:bg-black rounded-xl p-2 flex items-center justify-center flex-shrink-0">
                  <img src={item.imageUrl} alt={item.name} className="w-full h-full object-contain" />
                </div>
                
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-primary dark:text-white mb-1">{item.name}</h3>
                  <p className="text-sm text-secondary font-mono">${item.price}</p>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex items-center bg-background dark:bg-black rounded-lg border border-border dark:border-white/10">
                    <button onClick={() => dispatch(updateQuantity({ id: item.id, delta: -1 }))} className="p-2 text-secondary hover:text-primary dark:hover:text-white">
                      <Minus size={14} />
                    </button>
                    <span className="w-8 text-center text-sm font-mono text-primary dark:text-white">{item.quantity}</span>
                    <button onClick={() => dispatch(updateQuantity({ id: item.id, delta: 1 }))} className="p-2 text-secondary hover:text-primary dark:hover:text-white">
                      <Plus size={14} />
                    </button>
                  </div>
                  
                  <button onClick={() => dispatch(removeFromCart(item.id))} className="p-2 text-red-500 hover:bg-red-500/10 rounded-lg transition-colors">
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-4">
            <div className="bg-surface dark:bg-[#111] p-8 rounded-3xl border border-border dark:border-white/5 sticky top-32">
              <h3 className="text-xl font-semibold text-primary dark:text-white mb-6">{t.summary}</h3>
              
              <div className="space-y-3 mb-8 text-sm">
                <div className="flex justify-between text-secondary">
                  <span>{t.subtotal}</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-secondary">
                  <span>Shipping</span>
                  <span>Free</span>
                </div>
                <div className="flex justify-between text-primary dark:text-white font-bold text-lg pt-4 border-t border-border/50">
                  <span>{t.total}</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
              </div>

              <button 
                onClick={() => onNavigate(Page.ORDER)}
                className="w-full py-4 bg-primary dark:bg-white text-background dark:text-black rounded-xl font-bold text-lg hover:opacity-90 transition-opacity shadow-lg flex items-center justify-center gap-2 group"
              >
                {t.checkout}
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform rtl:rotate-180" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;