import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-espresso text-ivory pt-24 pb-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-24">

          <div className="lg:col-span-2">
            <h2 className="text-3xl font-serif tracking-[0.2em] mb-6">VIORA</h2>
            <p className="font-serif italic text-ivory/70 mb-8 max-w-sm">
              American-crafted jewelry for the moments that define a lifetime.
            </p>
            <p className="text-xs uppercase tracking-widest text-ivory/50">
              48 West 47th Street · New York
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-gold mb-6">Shop</h4>
            <ul className="flex flex-col gap-4 text-sm font-serif">
              <li><Link to="/eternity" className="hover:text-gold transition-colors">Eternity Rings</Link></li>
              <li><Link to="/wedding-bands" className="hover:text-gold transition-colors">Wedding Bands</Link></li>
              <li><Link to="/bridal" className="hover:text-gold transition-colors">Bridal</Link></li>
              <li><Link to="/high-jewelry" className="hover:text-gold transition-colors">High Jewelry</Link></li>
              <li><Link to="/the-archive" className="hover:text-gold transition-colors">The Archive</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-gold mb-6">Studio</h4>
            <ul className="flex flex-col gap-4 text-sm font-serif">
              <li><Link to="/bespoke" className="hover:text-gold transition-colors">Book A Viewing</Link></li>
              <li><Link to="/bespoke" className="hover:text-gold transition-colors">Bespoke Design</Link></li>
              <li><Link to="/journal" className="hover:text-gold transition-colors">The Journal</Link></li>
              <li><Link to="/login" className="hover:text-gold transition-colors">My Account</Link></li>
              <li><Link to="/wishlist" className="hover:text-gold transition-colors">Wishlist</Link></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center border-t border-ivory/10 pt-8 text-[10px] uppercase tracking-widest text-ivory/50 gap-4">
          <p>© 2026 VIORA FINE JEWELRY · NEW YORK, NY</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gold transition-colors">Privacy</a>
            <a href="#" className="hover:text-gold transition-colors">Terms</a>
            <a href="#" className="hover:text-gold transition-colors">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
