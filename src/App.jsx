import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Context Providers
import { ToastProvider } from './context/ToastContext';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { SearchProvider } from './context/SearchContext';

// Global Components
import ToastNotification from './components/ToastNotification';
import BackToTop from './components/BackToTop';
import SearchModal from './components/SearchModal';

// Pages
import Home from './pages/Home';
import CollectionPage from './pages/CollectionPage';
import EternityPage from './pages/EternityPage';
import WeddingBandsPage from './pages/WeddingBandsPage';
import BridalPage from './pages/BridalPage';
import PaveBandsPage from './pages/PaveBandsPage';
import SolitairePage from './pages/SolitairePage';
import ArchivePage from './pages/ArchivePage';
import HighJewelryPage from './pages/HighJewelryPage';
import ProductDetail from './pages/ProductDetail';
import CartPage from './pages/CartPage';
import WishlistPage from './pages/WishlistPage';
import JournalPage from './pages/JournalPage';
import JournalArticle from './pages/JournalArticle';
import BespokePage from './pages/BespokePage';
import LoginPage from './pages/auth/LoginPage';
import SignupPage from './pages/auth/SignupPage';
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage';
import ProfilePage from './pages/ProfilePage';
import NotFound from './pages/NotFound';

gsap.registerPlugin(ScrollTrigger);

function AppContent() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(lenis.raf);
    };
  }, []);

  return (
    <div className="min-h-screen bg-ivory text-espresso selection:bg-gold selection:text-ivory">
      <ToastNotification />
      <BackToTop />
      <SearchModal />
      <Routes>
        <Route path="/" element={<Home />} />

        {/* Collections */}
        <Route path="/eternity" element={<EternityPage />} />
        <Route path="/wedding-bands" element={<WeddingBandsPage />} />
        <Route path="/bridal" element={<BridalPage />} />
        <Route path="/solitaire" element={<SolitairePage />} />
        <Route path="/pave-bands" element={<PaveBandsPage />} />
        <Route path="/high-jewelry" element={<HighJewelryPage />} />
        <Route path="/the-archive" element={<ArchivePage />} />

        {/* Product */}
        <Route path="/product/:slug" element={<ProductDetail />} />

        {/* Cart & Wishlist */}
        <Route path="/cart" element={<CartPage />} />
        <Route path="/wishlist" element={<WishlistPage />} />

        {/* Journal */}
        <Route path="/journal" element={<JournalPage />} />
        <Route path="/journal/:slug" element={<JournalArticle />} />

        {/* Bespoke */}
        <Route path="/bespoke" element={<BespokePage />} />

        {/* Auth */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />

        {/* Profile */}
        <Route path="/profile" element={<ProfilePage />} />

        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <Router>
      <ToastProvider>
        <AuthProvider>
          <CartProvider>
            <WishlistProvider>
              <SearchProvider>
                <AppContent />
              </SearchProvider>
            </WishlistProvider>
          </CartProvider>
        </AuthProvider>
      </ToastProvider>
    </Router>
  );
}

export default App;
