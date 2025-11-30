
import React, { useState, useEffect } from 'react';
import { Atom, Moon, Sun, ShoppingBag, User, Menu, X, LayoutDashboard, Languages, ArrowRight, LogOut, ChevronRight } from 'lucide-react';
import { Page } from '../types';
import { TRANSLATIONS } from '../constants';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store/store';
import { setCurrentPage, toggleTheme, setLanguage } from '../store/uiSlice';
import { logout } from '../store/authSlice';

const Header: React.FC = () => {
  const dispatch = useDispatch();
  const { currentPage, theme, language: lang } = useSelector((state: RootState) => state.ui);
  const { isAuthenticated, user } = useSelector((state: RootState) => state.auth);
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const t = TRANSLATIONS[lang].nav;
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Prevent scrolling when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [mobileMenuOpen]);

  const isAdmin = isAuthenticated && user?.role === 'Admin';

  const baseNavLinks = [
    {
      name: t.home,
      id: Page.HOME,
      image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&q=80&w=600',
      subtitle: 'Discover Excellence'
    },
    {
      name: t.shop,
      id: Page.SHOP,
      image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&q=80&w=600',
      subtitle: 'Browse Collection'
    },
    {
      name: t.story,
      id: Page.STORY,
      image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&q=80&w=600',
      subtitle: 'Our Legacy'
    },
  ];

  const adminLinks = isAdmin ? [
    {
      name: t.dashboard,
      id: Page.DASHBOARD,
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=600',
      subtitle: 'Admin Control'
    },
    {
      name: 'Orders',
      id: Page.DASHBOARD, // Directing to Dashboard for demo
      image: 'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&q=80&w=600',
      subtitle: 'Manage Shipments'
    }
  ] : [];

  const navLinks = [...baseNavLinks, ...adminLinks];

  const handleNavClick = (pageId: Page) => {
    dispatch(setCurrentPage(pageId));
    setMobileMenuOpen(false);
  };

  const handleLogout = () => {
    dispatch(logout());
    dispatch(setCurrentPage(Page.HOME));
    setMobileMenuOpen(false);
  };

  return (
    <>
      <nav className="fixed top-6 left-0 right-0 z-50 px-6 md:px-12 flex justify-between items-start pointer-events-none">

        {/* --- LEFT CAPSULE: LOGO --- */}
        <div
          className="pointer-events-auto bg-white/90 dark:bg-black/90 backdrop-blur-xl border border-black/5 dark:border-white/10 rounded-full h-12 px-4 flex items-center gap-3 cursor-pointer group shadow-xl transition-all hover:scale-105"
          onClick={() => dispatch(setCurrentPage(Page.HOME))}
        >
          <div className="text-primary dark:text-white transition-colors">
            <Atom className="w-5 h-5 group-hover:rotate-180 transition-transform duration-700" strokeWidth={2} />
          </div>
          <span className="font-bold text-sm tracking-widest text-primary dark:text-white">VEXON</span>
        </div>

        {/* --- CENTER CAPSULE: NAVIGATION (Desktop) --- */}
        <div
          className="hidden md:flex flex-col items-center pointer-events-auto relative z-50"
          onMouseLeave={() => setHoveredLink(null)}
        >
          <div className="bg-white/90 dark:bg-black/90 backdrop-blur-xl border border-black/5 dark:border-white/10 rounded-full h-12 px-2 flex items-center shadow-xl relative z-20">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.id)}
                onMouseEnter={() => setHoveredLink(link.name)}
                className={`relative px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 ${currentPage === link.id
                    ? 'bg-primary text-white dark:bg-white dark:text-black shadow-md'
                    : 'text-secondary hover:text-primary dark:hover:text-white'
                  }`}
              >
                {link.name}
              </button>
            ))}
          </div>

          {/* Floating Mega Menu (Background Image Style) */}
          <div
            className={`absolute top-14 w-[380px] h-[240px] rounded-3xl shadow-2xl transition-all duration-300 overflow-hidden border border-black/5 dark:border-white/10 z-10 origin-top ${hoveredLink ? 'opacity-100 translate-y-0 scale-100 visible' : 'opacity-0 -translate-y-4 scale-95 invisible'
              }`}
          >
            {navLinks.map((link) => (
              <div
                key={link.name}
                className={`absolute inset-0 bg-cover bg-center transition-opacity duration-500 ease-in-out ${hoveredLink === link.name ? 'opacity-100' : 'opacity-0'
                  }`}
                style={{ backgroundImage: `url(${link.image})` }}
              >
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-8 flex flex-col items-start transform transition-transform duration-500 translate-y-0">
                  <span className="inline-block px-3 py-1 mb-3 rounded-full bg-white/20 backdrop-blur-md border border-white/10 text-white text-[10px] font-bold uppercase tracking-widest">
                    Featured
                  </span>
                  <p className="text-white font-bold text-2xl uppercase tracking-wider mb-1 drop-shadow-lg">{link.name}</p>
                  <p className="text-white/80 text-xs font-mono tracking-widest">{link.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* --- RIGHT CAPSULE: ACTIONS --- */}
        <div className="pointer-events-auto bg-white/90 dark:bg-black/90 backdrop-blur-xl border border-black/5 dark:border-white/10 rounded-full h-12 px-2 flex items-center gap-1 shadow-xl">

          <div className="hidden md:flex items-center gap-1">
            <button onClick={() => dispatch(setLanguage(lang === 'en' ? 'ar' : 'en'))} className="w-9 h-9 flex items-center justify-center rounded-full text-[10px] font-bold font-mono text-primary dark:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors uppercase">
              {lang === 'en' ? 'AR' : 'EN'}
            </button>

            <button onClick={() => dispatch(toggleTheme())} className="w-9 h-9 flex items-center justify-center rounded-full text-primary dark:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
              {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
            </button>

            <div className="w-[1px] h-4 bg-black/10 dark:bg-white/10 mx-1"></div>
          </div>

          <button onClick={() => dispatch(setCurrentPage(Page.CART))} className="w-9 h-9 flex items-center justify-center rounded-full text-primary dark:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors relative">
            <ShoppingBag size={14} />
            {cartCount > 0 && (
              <span className="absolute top-1 right-1 w-3.5 h-3.5 flex items-center justify-center text-[8px] font-bold bg-red-500 text-white rounded-full border border-white dark:border-black">
                {cartCount}
              </span>
            )}
          </button>

          <div className="hidden md:block">
            {isAdmin ? (
              <button onClick={() => dispatch(setCurrentPage(Page.DASHBOARD))} className="w-9 h-9 flex items-center justify-center rounded-full text-accent hover:opacity-80 transition-opacity">
                <LayoutDashboard size={14} />
              </button>
            ) : (
              <button onClick={() => dispatch(setCurrentPage(Page.LOGIN))} className="w-9 h-9 flex items-center justify-center rounded-full overflow-hidden hover:opacity-80 transition-opacity">
                <User size={14} className="text-primary dark:text-white" />
              </button>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden w-9 h-9 flex items-center justify-center rounded-full text-primary dark:text-white hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu size={16} />
          </button>

        </div>
      </nav>

      {/* --- REDESIGNED PREMIUM MOBILE SIDEBAR --- */}
      <div className={`fixed inset-0 z-[100] md:hidden pointer-events-none`}>

        {/* Backdrop with Blur */}
        <div
          className={`absolute inset-0 bg-black/60 backdrop-blur-md transition-opacity duration-500 pointer-events-auto ${mobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
          onClick={() => setMobileMenuOpen(false)}
        ></div>

        {/* Sidebar Drawer */}
        <div className={`absolute top-0 right-0 w-[85vw] max-w-[400px] h-full bg-surface dark:bg-[#0a0a0a] shadow-2xl transition-transform duration-500 ease-out border-l border-white/10 pointer-events-auto flex flex-col ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>

          {/* Sidebar Header */}
          <div className="p-6 flex justify-between items-center border-b border-black/5 dark:border-white/5">
            <div className="flex items-center gap-2">
              <Atom className="w-5 h-5 text-primary dark:text-white" />
              <span className="font-bold text-sm tracking-widest text-primary dark:text-white">VEXON</span>
            </div>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="w-10 h-10 rounded-full bg-black/5 dark:bg-white/5 flex items-center justify-center text-primary dark:text-white hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* Sidebar Links (Centered & Staggered) */}
          <div className="flex-1 flex flex-col justify-center px-8 space-y-2 overflow-y-auto">
            {navLinks.map((link, idx) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.id)}
                className={`group flex items-center justify-between py-4 text-2xl font-light text-primary dark:text-white border-b border-black/5 dark:border-white/5 transition-all duration-500 delay-[${idx * 100}ms] ${mobileMenuOpen ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'}`}
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                <span>{link.name}</span>
                <ChevronRight size={18} className="text-secondary opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
              </button>
            ))}
          </div>

          {/* Sidebar Footer: Control Center */}
          <div className="p-6 bg-surfaceLight dark:bg-black/40 border-t border-black/5 dark:border-white/5 space-y-4">

            {/* User Status */}
            {isAuthenticated && user ? (
              <div className="flex items-center justify-between p-4 bg-white dark:bg-white/5 rounded-2xl mb-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-accent/20 overflow-hidden">
                    <img src={user.avatar} className="w-full h-full object-cover" alt="User" />
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-bold text-primary dark:text-white">{user.name}</p>
                    <p className="text-[10px] text-secondary">{user.email}</p>
                  </div>
                </div>
                <button onClick={handleLogout} className="text-red-500 p-2"><LogOut size={18} /></button>
              </div>
            ) : (
              <button
                onClick={() => handleNavClick(Page.LOGIN)}
                className="w-full py-3 bg-primary dark:bg-white text-white dark:text-black rounded-xl font-bold text-xs uppercase tracking-widest mb-4"
              >
                {t.login}
              </button>
            )}

            {/* Controls Grid */}
            <div className="grid grid-cols-2 gap-3">
              {/* Language */}
              <button
                onClick={() => dispatch(setLanguage(lang === 'en' ? 'ar' : 'en'))}
                className="flex items-center justify-center gap-2 p-4 bg-white dark:bg-white/5 rounded-2xl border border-black/5 dark:border-white/5 text-primary dark:text-white hover:border-accent transition-colors"
              >
                <Languages size={18} />
                <span className="text-xs font-bold">{lang === 'en' ? 'Arabic' : 'English'}</span>
              </button>

              {/* Theme */}
              <button
                onClick={() => dispatch(toggleTheme())}
                className="flex items-center justify-center gap-2 p-4 bg-white dark:bg-white/5 rounded-2xl border border-black/5 dark:border-white/5 text-primary dark:text-white hover:border-accent transition-colors"
              >
                {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
                <span className="text-xs font-bold">{theme === 'dark' ? 'Light' : 'Dark'}</span>
              </button>
            </div>
          </div>

        </div>
      </div>
    </>
  );
};

export default Header;
