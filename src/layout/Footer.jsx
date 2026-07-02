import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-espresso text-ivory pt-24 pb-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-24">
          
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-serif tracking-[0.2em] mb-6">MAISON D'OR</h2>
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
              <li><a href="#" className="hover:text-gold transition-colors">Eternity Rings</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Wedding Bands</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Engagement</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">High Jewelry</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Signature Pieces</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-gold mb-6">Studio</h4>
            <ul className="flex flex-col gap-4 text-sm font-serif">
              <li><a href="#" className="hover:text-gold transition-colors">Book A Viewing</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Bespoke Design</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Our Diamonds</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Sustainability</a></li>
              <li><a href="#" className="hover:text-gold transition-colors">Lifetime Care</a></li>
            </ul>
          </div>

        </div>

        <div className="flex flex-col md:flex-row justify-between items-center border-t border-ivory/10 pt-8 text-[10px] uppercase tracking-widest text-ivory/50 gap-4">
          <p>© 2026 MAISON D'OR FINE JEWELRY · NEW YORK, NY</p>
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
