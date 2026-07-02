import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const LuxuryEditorial = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(sectionRef.current, {
        backgroundPosition: "50% 100%",
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="relative h-[80vh] w-full flex items-center justify-center text-ivory bg-cover bg-center"
      style={{ backgroundImage: "url('https://images.unsplash.com/photo-1601297746146-563b7e77dbad?q=80&w=2000&auto=format&fit=crop')" }}
    >
      <div className="absolute inset-0 bg-espresso/40"></div>
      
      <div className="relative z-10 text-center max-w-3xl px-4">
        <h2 className="text-5xl md:text-7xl font-serif italic font-light leading-tight mb-8">
          "Jewelry has the power to be this one little thing that makes you feel unique."
        </h2>
        <button className="bg-transparent border-b border-ivory text-ivory pb-2 uppercase tracking-widest text-xs font-semibold hover:text-gold hover:border-gold transition-colors duration-300">
          Discover Our Heritage
        </button>
      </div>
    </section>
  );
};

export default LuxuryEditorial;
