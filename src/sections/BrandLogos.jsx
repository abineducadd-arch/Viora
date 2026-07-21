import React from 'react';
import Image from '../components/Image';
import DiamondBand01 from '../assets/products/diamond-band-01.webp';

const BrandLogos = () => {
  return (
    <section className="bg-ivory border-t border-espresso/10">
      {/* Top Split Section */}
      <div className="flex flex-col md:flex-row h-auto md:h-[350px]">
        {/* Left Side: Buttons and Logos */}
        <div className="w-full md:w-1/2 flex flex-col justify-center px-8 md:px-16 lg:px-24 py-12 md:py-0 border-r border-espresso/10">
          
          <div className="flex flex-col sm:flex-row gap-4 mb-16">
            <button className="bg-espresso text-ivory px-8 py-4 uppercase tracking-[0.15em] text-[10px] font-semibold hover:bg-gold hover:text-ivory transition-colors w-full sm:w-auto text-center">
              Shop Eternity Rings
            </button>
            <button className="bg-transparent border border-espresso/20 text-espresso px-8 py-4 uppercase tracking-[0.15em] text-[10px] font-semibold hover:border-espresso transition-colors w-full sm:w-auto text-center">
              Book a Viewing
            </button>
          </div>

          <div className="flex items-center gap-6 opacity-70 flex-wrap">
            <span className="uppercase tracking-[0.2em] text-[10px] font-semibold text-espresso mr-4">As Seen In</span>
            <span className="font-serif tracking-widest text-lg">VOGUE</span>
            <span className="font-serif tracking-widest text-lg">HARPER'S</span>
            <span className="font-serif tracking-widest text-lg">TOWN&COUNTRY</span>
          </div>
        </div>

        {/* Right Side: Image and Floating Box */}
        <div className="w-full md:w-1/2 relative h-[300px] md:h-full">
          <div className="absolute inset-0">
            <Image src={DiamondBand01} alt="Signature Eternity Band" className="w-full h-full" loading="eager" />
          </div>
          
          {/* Floating Box */}
          <div className="absolute top-1/2 -translate-y-1/2 left-0 md:-left-8 bg-ivory/95 p-6 shadow-md border border-espresso/5 min-w-[280px]">
            <p className="uppercase tracking-[0.2em] text-[8px] text-espresso/60 font-semibold mb-2">
              SHOP THE LOOK
            </p>
            <p className="font-serif italic text-lg text-espresso mb-1">
              The Signature Eternity Band
            </p>
            <p className="text-[10px] font-sans text-espresso/70">
              4.2 ct &middot; Platinum &middot; $18,400
            </p>
          </div>
        </div>
      </div>

      {/* Marquee Banner */}
      <div className="bg-[#1A1A1A] text-[#C5A059] py-3 overflow-hidden whitespace-nowrap">
        <div className="inline-block animate-[scroll_30s_linear_infinite]">
          {/* Repeat text to ensure continuous scrolling */}
          {[...Array(3)].map((_, i) => (
            <span key={i} className="text-[10px] uppercase tracking-[0.2em] font-medium mx-4">
              GIA CERTIFIED <span className="mx-8">&diams;</span>
              ETHICALLY SOURCED <span className="mx-8">&diams;</span>
              HANDCRAFTED IN NEW YORK <span className="mx-8">&diams;</span>
              PRIVATE VIEWINGS <span className="mx-8">&diams;</span>
              LIFETIME DIAMOND GUARANTEE <span className="mx-8">&diams;</span>
              COMPLIMENTARY SHIPPING <span className="mx-8">&diams;</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandLogos;
