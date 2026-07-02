import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const Hero = () => {
  const leftColRef = useRef(null);
  const rightColRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animating the left column text
      gsap.fromTo(leftColRef.current.children,
        { y: 40, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 1.2, stagger: 0.2, ease: "power3.out", delay: 0.2 }
      );
      
      // Animating the right column image container
      gsap.fromTo(rightColRef.current,
        { autoAlpha: 0, scale: 1.05 },
        { autoAlpha: 1, scale: 1, duration: 1.5, ease: "power2.out" }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <section className="relative min-h-screen bg-ivory flex flex-col md:flex-row pt-[140px] lg:pt-[160px]">
      {/* Left Text Column */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-8 md:p-16 lg:p-24 bg-ivory z-10 relative">
        <div className="max-w-md w-full" ref={leftColRef}>
          <p className="uppercase tracking-[0.2em] text-[10px] font-semibold text-gold mb-10 opacity-0">
            &mdash; THE FOREVER EDIT &bull; SPRING 2026
          </p>
          <h1 className="text-6xl md:text-7xl lg:text-[5.5rem] font-serif font-light leading-[1.1] mb-8 text-espresso opacity-0">
            Worn by <br className="hidden md:block"/>icons.<br />Made for <br className="hidden md:block"/>you.
          </h1>
          <p className="text-espresso/70 leading-relaxed font-sans text-sm opacity-0">
            Hand-set eternity rings and wedding bands inspired by enduring legacies and the refined silhouettes of modern luxury. Forged in our New York studio, set with ethically sourced diamonds.
          </p>
        </div>
      </div>

      {/* Right Image Column */}
      <div className="w-full md:w-1/2 relative min-h-[60vh] md:min-h-0" ref={rightColRef}>
        <div 
          ref={imageRef}
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1000&auto=format&fit=crop')" }}
        ></div>
        
        {/* Floating Box overlay matching the image */}
        <div className="absolute top-12 left-12 bg-ivory/95 backdrop-blur-sm p-5 shadow-sm max-w-[240px]">
          <p className="uppercase tracking-[0.2em] text-[8px] text-espresso/60 font-semibold mb-2">
            COVER MUSE &bull; SPRING 2026
          </p>
          <p className="font-serif italic text-lg text-espresso">
            The Muse Stack
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
