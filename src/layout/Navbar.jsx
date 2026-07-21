import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Search, ShoppingBag, Heart, User, Menu, X, LogOut, UserCircle, Package } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';
import { useSearch } from '../context/SearchContext';
import CartDrawer from '../components/CartDrawer';

const topNavLinks = [
  { label: 'Eternity', to: '/eternity' },
  { label: 'Wedding Bands', to: '/wedding-bands' },
  { label: 'Bridal', to: '/bridal' },
  { label: 'Bespoke', to: '/bespoke' },
];

const subNavLinks = [
  { label: 'Eternity', to: '/eternity' },
  { label: 'Pavé Bands', to: '/pave-bands' },
  { label: 'Solitaire', to: '/solitaire' },
  { label: 'High Jewelry', to: '/high-jewelry' },
  { label: 'The Archive', to: '/the-archive' },
  { label: 'Journal', to: '/journal' },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();
  const { user, isAuthenticated, logout } = useAuth();
  const { openSearch } = useSearch();
  const location = useLocation();
  const navigate = useNavigate();
  const userMenuRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => { setIsMobileOpen(false); setIsUserMenuOpen(false); }, [location.pathname]);

  // Close user menu on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setIsUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isActive = (to) => {
    if (to === '/wedding-bands' && ['/pave-bands', '/solitaire', '/high-jewelry', '/the-archive'].some(path => location.pathname.startsWith(path))) {
      return true;
    }
    return location.pathname === to || location.pathname.startsWith(to + '/');
  };

  const handleLogout = () => {
    logout();
    setIsUserMenuOpen(false);
    navigate('/');
  };

  const getTheme = () => {
    const isCollection = ['/eternity', '/wedding-bands', '/bridal', '/bespoke', '/solitaire', '/pave-bands', '/high-jewelry', '/the-archive'].some(path => location.pathname.startsWith(path));
    
    if (isCollection) {
      return {
        navBg: isScrolled ? 'bg-surface/95 backdrop-blur-md border-outline-variant/30 py-4 shadow-sm text-primary' : 'bg-surface border-transparent py-6 text-primary',
        linkClass: (to) => `font-label-sm text-label-sm tracking-[0.15em] transition-all duration-300 uppercase ${isActive(to) ? 'text-primary font-medium border-b border-primary pb-1' : 'text-on-surface-variant font-normal hover:text-primary hover:tracking-[0.2em]'}`,
        logoClass: 'text-primary hover:opacity-85 font-headline-lg tracking-[0.2em] font-light transition-opacity',
        iconHoverClass: 'hover:opacity-70 text-primary transition-opacity',
        badgeClass: 'bg-primary text-white text-[8px] rounded-full w-3.5 h-3.5 flex items-center justify-center font-sans font-medium',
        mobileBg: 'bg-surface text-on-surface',
        subNavLinkClass: (to) => `text-[10px] uppercase tracking-[0.2em] transition-colors ${isActive(to) ? 'text-primary font-semibold' : 'text-on-surface-variant hover:text-primary'}`
      };
    }

    return {
      navBg: isScrolled ? 'bg-ivory/95 backdrop-blur-md border-espresso/10 py-4 shadow-sm text-espresso' : 'bg-ivory border-transparent py-6 text-espresso',
      linkClass: (to) => `text-xs font-semibold uppercase tracking-widest transition-colors ${isActive(to) ? 'text-gold' : 'hover:text-gold'}`,
      logoClass: 'text-espresso hover:text-gold transition-colors tracking-[0.2em] font-light',
      iconHoverClass: 'hover:text-gold text-espresso transition-colors',
      badgeClass: 'bg-gold text-ivory text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-sans',
      mobileBg: 'bg-ivory text-espresso',
      subNavLinkClass: (to) => `text-[10px] uppercase tracking-[0.2em] transition-colors ${isActive(to) ? 'text-espresso font-semibold' : 'text-espresso/60 hover:text-espresso'}`
    };
  };

  const theme = getTheme();

  return (
    <>
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 border-b ${theme.navBg}`}>
        <div className="max-w-7xl mx-auto px-4 lg:px-8 flex items-center justify-between">

          {/* Left Nav — Desktop */}
          <div className="hidden lg:flex items-center gap-8">
            {topNavLinks.map(({ label, to }) => (
              <Link
                key={label}
                to={to}
                className={theme.linkClass(to)}
              >
                {label}
              </Link>
            ))}
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setIsMobileOpen(true)}
            className={`lg:hidden p-2 ${theme.iconHoverClass}`}
            aria-label="Open menu"
          >
            <Menu size={20} />
          </button>

          {/* Logo */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
            <Link to="/" className={`text-2xl md:text-3xl font-serif ${theme.logoClass}`}>
              VIORA
            </Link>
          </div>

          {/* Right Nav Icons */}
          <div className="flex items-center gap-4 md:gap-6">
            {/* Search */}
            <button onClick={openSearch} className={theme.iconHoverClass} aria-label="Search">
              <Search size={18} />
            </button>

            {/* User — Desktop */}
            {isAuthenticated ? (
              <div className="relative hidden md:block" ref={userMenuRef}>
                <button
                  onClick={() => setIsUserMenuOpen(v => !v)}
                  className={`flex items-center gap-2 ${theme.iconHoverClass}`}
                  aria-label="User menu"
                >
                  <div className="w-7 h-7 rounded-full bg-espresso text-ivory text-xs flex items-center justify-center font-semibold">
                    {user?.avatar || user?.name?.charAt(0).toUpperCase()}
                  </div>
                </button>
                {isUserMenuOpen && (
                  <div className="absolute right-0 top-full mt-3 w-52 bg-ivory border border-espresso/10 shadow-xl z-50 text-espresso">
                    <div className="px-4 py-3 border-b border-espresso/10">
                      <p className="font-serif text-sm">{user?.name}</p>
                      <p className="text-[10px] text-espresso/50 truncate">{user?.email}</p>
                    </div>
                    <div className="py-2">
                      <Link to="/profile" className="flex items-center gap-3 px-4 py-2.5 text-xs uppercase tracking-wider hover:text-gold transition-colors">
                        <UserCircle size={14} /> Profile
                      </Link>
                      <Link to="/profile?tab=orders" className="flex items-center gap-3 px-4 py-2.5 text-xs uppercase tracking-wider hover:text-gold transition-colors">
                        <Package size={14} /> Orders
                      </Link>
                      <Link to="/wishlist" className="flex items-center gap-3 px-4 py-2.5 text-xs uppercase tracking-wider hover:text-gold transition-colors">
                        <Heart size={14} /> Wishlist
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 px-4 py-2.5 text-xs uppercase tracking-wider hover:text-gold transition-colors w-full text-left border-t border-espresso/10 mt-1"
                      >
                        <LogOut size={14} /> Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" className={`hidden md:block ${theme.iconHoverClass}`} aria-label="Sign in">
                <User size={18} />
              </Link>
            )}

            {/* Wishlist */}
            <Link to="/wishlist" className={`relative hidden md:block ${theme.iconHoverClass}`} aria-label="Wishlist">
              <Heart size={18} />
              {wishlistCount > 0 && (
                <span className={theme.badgeClass}>
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Cart */}
            <button
              onClick={() => setIsCartOpen(true)}
              className={`relative ${theme.iconHoverClass}`}
              aria-label="Cart"
            >
              <ShoppingBag size={18} />
              {cartCount > 0 && (
                <span className={theme.badgeClass}>
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Sub Nav — Desktop */}
        <div className={`hidden lg:flex justify-center gap-12 mt-6 transition-all duration-300 ${isScrolled ? 'h-0 opacity-0 overflow-hidden mt-0' : 'h-auto opacity-100'}`}>
          {subNavLinks.map(({ label, to }) => (
            <Link
              key={label}
              to={to}
              className={theme.subNavLinkClass(to)}
            >
              {label}
            </Link>
          ))}
        </div>
      </nav>

      {/* Cart Drawer */}
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />

      {/* Mobile Menu Overlay */}
      {isMobileOpen && (
        <div className={`fixed inset-0 z-[250] flex flex-col ${theme.mobileBg}`}>
          <div className="flex items-center justify-between px-6 py-6 border-b border-espresso/10">
            <Link to="/" className="text-xl font-serif tracking-[0.2em]">VIORA</Link>
            <button onClick={() => setIsMobileOpen(false)} className={`p-2 ${theme.iconHoverClass}`}>
              <X size={20} />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-6 py-8 flex flex-col gap-1">
            <p className="text-[10px] uppercase tracking-[0.2em] opacity-40 mb-4">Collections</p>
            {[...topNavLinks, ...subNavLinks].map(({ label, to }) => (
              <Link
                key={label + to}
                to={to}
                onClick={() => setIsMobileOpen(false)}
                className={`py-3 text-2xl font-serif font-light border-b border-espresso/5 hover:text-gold transition-colors ${isActive(to) ? 'text-gold' : ''}`}
              >
                {label}
              </Link>
            ))}
            <div className="mt-8 pt-8 border-t border-espresso/10 flex flex-col gap-3">
              {isAuthenticated ? (
                <>
                  <Link to="/profile" className="text-sm uppercase tracking-widest hover:text-gold transition-colors">Profile</Link>
                  <Link to="/wishlist" className="text-sm uppercase tracking-widest hover:text-gold transition-colors">Wishlist ({wishlistCount})</Link>
                  <button onClick={() => { logout(); setIsMobileOpen(false); }} className="text-sm uppercase tracking-widest text-left hover:text-gold transition-colors">Sign Out</button>
                </>
              ) : (
                <>
                  <Link to="/login" className="text-sm uppercase tracking-widest hover:text-gold transition-colors">Sign In</Link>
                  <Link to="/signup" className="text-sm uppercase tracking-widest hover:text-gold transition-colors">Create Account</Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
