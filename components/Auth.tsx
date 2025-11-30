
import React from 'react';
import { Page, Language } from '../types';
import { Atom, ArrowRight, Mail, Lock, User } from 'lucide-react';
import { TRANSLATIONS } from '../constants';
import { useDispatch } from 'react-redux';
import { login } from '../store/authSlice';

interface AuthProps {
  page: Page.LOGIN | Page.SIGNUP;
  onNavigate: (page: Page) => void;
  lang: Language;
}

const Auth: React.FC<AuthProps> = ({ page, onNavigate, lang }) => {
  const isLogin = page === Page.LOGIN;
  const t = TRANSLATIONS[lang].auth;
  const dispatch = useDispatch();

  const handleAuth = () => {
    // Simulate login
    dispatch(login({
      name: 'Sofyan Ahmed',
      email: 'sofyan@vexon.tech',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100',
      role: 'Admin'
    }));
    onNavigate(Page.DASHBOARD);
  };

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 flex items-center justify-center bg-background relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="w-full max-w-md relative z-10">
        <div className="bg-surface dark:bg-[#0a0a0a] border border-border dark:border-white/10 rounded-[2rem] p-8 md:p-12 shadow-2xl backdrop-blur-xl">
          
          <div className="text-center mb-10">
            <div className="inline-flex justify-center mb-6">
               <div className="w-12 h-12 bg-primary dark:bg-white text-background dark:text-black rounded-full flex items-center justify-center">
                  <Atom size={24} />
               </div>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-primary dark:text-white mb-2">
              {isLogin ? t.welcomeBack : t.createAccount}
            </h1>
            <p className="text-secondary text-sm">
              {isLogin ? t.loginDesc : t.signupDesc}
            </p>
          </div>

          <form className="space-y-6">
            {!isLogin && (
              <div className="space-y-2">
                <label className="text-xs font-mono text-secondary uppercase ml-1 rtl:ml-0 rtl:mr-1">{t.fullName}</label>
                <div className="relative">
                  <User className="absolute left-4 rtl:left-auto rtl:right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary" />
                  <input 
                    type="text" 
                    className="w-full bg-background dark:bg-black/50 border border-border dark:border-white/10 rounded-xl py-3 pl-10 pr-4 rtl:pl-4 rtl:pr-10 text-primary dark:text-white focus:border-accent outline-none transition-colors"
                    placeholder="John Doe"
                  />
                </div>
              </div>
            )}
            
            <div className="space-y-2">
              <label className="text-xs font-mono text-secondary uppercase ml-1 rtl:ml-0 rtl:mr-1">{t.email}</label>
              <div className="relative">
                <Mail className="absolute left-4 rtl:left-auto rtl:right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary" />
                <input 
                  type="email" 
                  className="w-full bg-background dark:bg-black/50 border border-border dark:border-white/10 rounded-xl py-3 pl-10 pr-4 rtl:pl-4 rtl:pr-10 text-primary dark:text-white focus:border-accent outline-none transition-colors"
                  placeholder="name@example.com"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-mono text-secondary uppercase ml-1 rtl:ml-0 rtl:mr-1">{t.password}</label>
              <div className="relative">
                <Lock className="absolute left-4 rtl:left-auto rtl:right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary" />
                <input 
                  type="password" 
                  className="w-full bg-background dark:bg-black/50 border border-border dark:border-white/10 rounded-xl py-3 pl-10 pr-4 rtl:pl-4 rtl:pr-10 text-primary dark:text-white focus:border-accent outline-none transition-colors"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button 
              type="button"
              onClick={handleAuth}
              className="w-full py-4 bg-primary dark:bg-white text-background dark:text-black rounded-xl font-bold text-sm uppercase tracking-widest hover:opacity-90 transition-opacity flex items-center justify-center gap-2 group"
            >
              {isLogin ? t.signIn : t.signUp}
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform rtl:rotate-180" />
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-sm text-secondary">
              {isLogin ? t.noAccount : t.hasAccount}{' '}
              <button 
                onClick={() => onNavigate(isLogin ? Page.SIGNUP : Page.LOGIN)}
                className="text-primary dark:text-white font-bold hover:underline"
              >
                {isLogin ? t.signUp : t.signIn}
              </button>
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Auth;
