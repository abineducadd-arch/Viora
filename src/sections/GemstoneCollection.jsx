import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from '../components/Image';
import GemEmerald from '../assets/gemstones/emerald2.webp';
import GemSapphire from '../assets/gemstones/sapphire2.webp';
import GemRuby from '../assets/gemstones/ruby2.webp';
import GemTsavorite from '../assets/gemstones/tsavorite2.webp';
import GemDiamond from '../assets/gemstones/diamond2.webp';
import GemMulti from '../assets/gemstones/multigem2.webp';

gsap.registerPlugin(ScrollTrigger);

const gems = [
  { n: "Emerald", c: "#0b6b3a", note: "Deep Forest", img: GemEmerald },
  { n: "Sapphire", c: "#1e3a8a", note: "Midnight", img: GemSapphire },
  { n: "Ruby", c: "#7a0e1f", note: "Crimson", img: GemRuby },
  { n: "Tsavorite", c: "#2f7a2e", note: "Lush Green", img: GemTsavorite },
  { n: "Diamond", c: "#cfcfcf", note: "Pure Light", img: GemDiamond },
  { n: "Multi-Gem", c: "linear-gradient(90deg,#0b6b3a,#1e3a8a,#7a0e1f,#d6a64a)", note: "Prism Spectrum", img: GemMulti },
];

const GemstoneCollection = () => {
  const sectionRef = useRef(null);
  const textRef = useRef(null);
  const gridRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(textRef.current.children,
        { y: 30, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 1, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' } }
      );
      
      gsap.fromTo(gridRef.current.children,
        { y: 30, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 1, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: gridRef.current, start: 'top 85%' } }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 md:py-32 bg-ivory text-espresso px-4 lg:px-8">
      <div className="max-w-[90rem] mx-auto">
        <div ref={textRef} className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="md:w-1/2">
            <h4 className="uppercase tracking-[0.2em] text-[10px] md:text-xs font-semibold text-gold mb-6">The Gem Bar</h4>
            <h2 className="text-4xl md:text-5xl lg:text-[4.5rem] font-serif font-light leading-[1.15]">
              Rare gemstones,<br/>
              <span className="italic">set with intention.</span>
            </h2>
          </div>
          <div className="md:w-1/3 md:pb-3">
            <p className="text-espresso/70 text-sm md:text-[15px] leading-relaxed font-sans max-w-md">
              Hand-selected from the world's most renowned mines. Each stone is meticulously matched to its setting by our lead gemologist — no two pieces alike.
            </p>
          </div>
        </div>

        <div ref={gridRef} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {gems.map((gem, i) => (
            <div key={i} className="group cursor-pointer flex flex-col">
              <div className="aspect-square w-full overflow-hidden mb-5 relative bg-espresso/5 shadow-sm">
                <Image 
                  src={gem.img} 
                  alt={gem.n} 
                  className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110" 
                />
                <div 
                  className="absolute bottom-3 left-3 w-[18px] h-[18px] rounded-full border-[1.5px] border-ivory shadow-md z-10"
                  style={{ background: gem.c }}
                />
                <div className="absolute inset-0 bg-espresso/0 group-hover:bg-espresso/5 transition-colors duration-500 pointer-events-none" />
              </div>
              <div>
                <h3 className="text-lg md:text-[22px] font-serif mb-1.5 group-hover:text-gold transition-colors duration-300">{gem.n}</h3>
                <p className="text-gold text-[9px] md:text-[10px] uppercase tracking-[0.15em] font-semibold">{gem.note}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GemstoneCollection;
