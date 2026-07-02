import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const gems = [
  { name: 'Emerald', desc: 'Vibrant & Lush', img: 'https://images.unsplash.com/photo-1615655406736-b3f50ef90f9b?q=80&w=800&auto=format&fit=crop' },
  { name: 'Sapphire', desc: 'Deep Celestial Blue', img: 'https://images.unsplash.com/photo-1596740156385-e11de6071911?q=80&w=800&auto=format&fit=crop' },
  { name: 'Ruby', desc: 'Fierce & Passionate', img: 'https://images.unsplash.com/photo-1601297746146-563b7e77dbad?q=80&w=800&auto=format&fit=crop' },
  { name: 'Diamond', desc: 'Pure Brilliance', img: 'https://images.unsplash.com/photo-1584347576571-081e64903328?q=80&w=800&auto=format&fit=crop' },
];

const GemstoneCollection = () => {
  const scrollRef = useRef(null);

  return (
    <section className="py-24 md:py-32 bg-ivory text-espresso px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto mb-16 md:mb-24 text-center">
        <h4 className="uppercase tracking-widest text-xs font-semibold text-gold mb-4">Rare Materials</h4>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-light">
          Colors of the Earth
        </h2>
      </div>

      <div 
        ref={scrollRef}
        className="flex overflow-x-auto gap-6 md:gap-8 pb-12 snap-x snap-mandatory hide-scrollbar pl-4 md:pl-[calc((100vw-80rem)/2)]"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {gems.map((gem, i) => (
          <div key={i} className="min-w-[280px] md:min-w-[400px] snap-center group cursor-pointer">
            <div className="aspect-square w-full overflow-hidden mb-6 relative shadow-lg">
              <div 
                className="w-full h-full bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"
                style={{ backgroundImage: `url('${gem.img}')` }}
              ></div>
              <div className="absolute inset-0 bg-espresso/10 group-hover:bg-transparent transition-colors duration-500"></div>
            </div>
            <h3 className="text-2xl font-serif mb-2">{gem.name}</h3>
            <p className="text-espresso/60 text-sm uppercase tracking-widest">{gem.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default GemstoneCollection;
