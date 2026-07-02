import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const StackBuilder = () => {
  const containerRef = useRef(null);
  const elementsRef = useRef([]);
  elementsRef.current = [];

  const addToRefs = el => {
    if (el && !elementsRef.current.includes(el)) {
      elementsRef.current.push(el);
    }
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(elementsRef.current,
        { y: 50, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 1.2,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 70%",
          }
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-24 md:py-32 bg-ivory text-espresso px-4">
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
        <h4 ref={addToRefs} className="uppercase tracking-widest text-xs font-semibold text-gold mb-6">The Art of Layering</h4>
        <h2 ref={addToRefs} className="text-4xl md:text-5xl lg:text-6xl font-serif font-light mb-8 max-w-2xl leading-tight">
          Curate Your Signature Stack.
        </h2>
        <p ref={addToRefs} className="text-espresso/70 text-sm md:text-base max-w-xl mb-12">
          Combine textures, metals, and diamond cuts to create a look that is entirely yours. Our interactive stack builder lets you visualize your bespoke combinations before you purchase.
        </p>
        
        <div ref={addToRefs} className="w-full max-w-4xl aspect-video bg-espresso/5 relative group cursor-pointer border border-espresso/10 flex items-center justify-center">
           {/* Placeholder for actual 3D / Interactive Builder */}
           <div className="absolute inset-0 bg-cover bg-center opacity-50 grayscale group-hover:grayscale-0 transition-all duration-700" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1596740156385-e11de6071911?q=80&w=1200&auto=format&fit=crop')"}}></div>
           <div className="relative z-10 bg-ivory text-espresso px-8 py-4 uppercase tracking-widest text-xs font-semibold group-hover:scale-105 transition-transform duration-500">
             Launch Stack Builder
           </div>
        </div>
      </div>
    </section>
  );
};

export default StackBuilder;
