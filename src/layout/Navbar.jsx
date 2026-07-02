import React, { useState, useEffect } from 'react';
import { Search, ShoppingBag, Heart, User, Menu } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 border-b ${isScrolled ? 'bg-ivory/95 backdrop-blur-md border-espresso/10 py-4 shadow-sm' : 'bg-ivory border-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 lg:px-8 flex items-center justify-between">
        
        {/* Left Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {['Eternity', 'Wedding Bands', 'Bridal', 'Bespoke'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-xs font-semibold uppercase tracking-widest hover:text-gold transition-colors">
              {item}
            </a>
          ))}
        </div>

        <button className="lg:hidden p-2">
          <Menu size={20} />
        </button>

        {/* Logo */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
          <a href="/" className="text-2xl md:text-3xl font-serif tracking-[0.2em] font-light">
            MAISON D'OR
          </a>
        </div>

        {/* Right Nav */}
        <div className="flex items-center gap-4 md:gap-6">
          <button className="hover:text-gold transition-colors"><Search size={18} /></button>
          <button className="hover:text-gold transition-colors hidden md:block"><User size={18} /></button>
          <button className="hover:text-gold transition-colors hidden md:block"><Heart size={18} /></button>
          <button className="hover:text-gold transition-colors relative">
            <ShoppingBag size={18} />
            <span className="absolute -top-2 -right-2 bg-gold text-ivory text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-sans">
              2
            </span>
          </button>
        </div>
      </div>

      {/* Sub Menu */}
      <div className={`hidden lg:flex justify-center gap-12 mt-6 transition-all duration-300 ${isScrolled ? 'h-0 opacity-0 overflow-hidden mt-0' : 'h-auto opacity-100'}`}>
        {['Eternity', 'Pavé Bands', 'Solitaire', 'High Jewelry', 'The Archive', 'Journal'].map((item) => (
          <a key={item} href={`#${item}`} className="text-[10px] uppercase tracking-[0.2em] text-espresso/60 hover:text-espresso transition-colors">
            {item}
          </a>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;
