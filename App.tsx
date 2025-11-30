
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Projects from './components/Projects';
import NewArrivals from './components/NewArrivals';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AIChat from './components/AIChat';
import IntroOverlay from './components/IntroOverlay';
import CustomCursor from './components/CustomCursor';
import Shop from './components/Shop';
import Cart from './components/Cart';
import Story from './components/Story';
import OrderNow from './components/OrderNow';
import Auth from './components/Auth';
import Dashboard from './components/Dashboard';
import PromoSection from './components/PromoSection';
import ProductDetails from './components/ProductDetails';
import TechSpecs from './components/TechSpecs';
import { Page, Product } from './types';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from './store/store';
import { toggleTheme, setLanguage, setCurrentPage } from './store/uiSlice';
import { addToCart } from './store/cartSlice';

const App: React.FC = () => {
  const [introComplete, setIntroComplete] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const dispatch = useDispatch();
  const { theme, language: lang, currentPage } = useSelector((state: RootState) => state.ui);

  // Scroll to top whenever page changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  // Handle Theme Side Effects
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // Handle Language Side Effects
  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  // Handler wrappers
  const handleSetCurrentPage = (page: Page) => dispatch(setCurrentPage(page));
  const handleToggleTheme = () => dispatch(toggleTheme());
  const handleToggleLang = () => dispatch(setLanguage(lang === 'en' ? 'ar' : 'en'));
  const handleAddToCart = (product: Product) => dispatch(addToCart(product));

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    dispatch(setCurrentPage(Page.PRODUCT_DETAILS));
    window.scrollTo(0, 0);
  };

  const isAuthPage = currentPage === Page.LOGIN || currentPage === Page.SIGNUP;

  return (
    <div className={`relative bg-background min-h-screen transition-colors duration-500 ${lang === 'ar' ? 'font-cairo' : ''}`}>
      
      <CustomCursor />
      <div className="noise-overlay"></div>

      {!introComplete && <IntroOverlay onComplete={() => setIntroComplete(true)} />}

      <div className={`transition-opacity duration-1000 ${introComplete ? 'opacity-100' : 'opacity-0'}`}>
        
        {!isAuthPage && <Header />}
        
        <main>
          {currentPage === Page.HOME && (
            <>
              <Hero lang={lang} setCurrentPage={handleSetCurrentPage} />
              <NewArrivals lang={lang} onNavigate={handleSetCurrentPage} onProductClick={handleProductClick} />
              <PromoSection lang={lang} />
              <TechSpecs lang={lang} />
              <Projects lang={lang} />
              <Experience lang={lang} />
              <Contact lang={lang} />
            </>
          )}

          {currentPage === Page.SHOP && <Shop lang={lang} addToCart={handleAddToCart} onProductClick={handleProductClick} />}
          
          {currentPage === Page.CART && (
            <Cart onNavigate={handleSetCurrentPage} />
          )}

          {currentPage === Page.STORY && <Story lang={lang} />}
          {currentPage === Page.ORDER && <OrderNow lang={lang} />}
          {currentPage === Page.DASHBOARD && <Dashboard onNavigate={handleSetCurrentPage} lang={lang} />}
          
          {(currentPage === Page.LOGIN || currentPage === Page.SIGNUP) && (
            <Auth page={currentPage} onNavigate={handleSetCurrentPage} lang={lang} />
          )}

          {currentPage === Page.PRODUCT_DETAILS && selectedProduct && (
            <ProductDetails 
              product={selectedProduct} 
              lang={lang} 
              onNavigate={handleSetCurrentPage} 
              addToCart={handleAddToCart} 
            />
          )}
        </main>
        
        {!isAuthPage && <Footer lang={lang} />}
        {!isAuthPage && <AIChat />}
      </div>
    </div>
  );
};

export default App;
