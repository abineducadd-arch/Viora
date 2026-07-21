import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from '../components/Image';
import EditorialFull from '../assets/lifestyle/editorial-full.webp';

gsap.registerPlugin(ScrollTrigger);

const LuxuryEditorial = () => {
  const sectionRef = useRef(null);
  const imageContainerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const img = imageContainerRef.current.querySelector('img');
      if (img) {
        // Set initial object position
        gsap.set(img, { objectPosition: "50% 0%" });
        
        gsap.to(img, {
          objectPosition: "50% 100%",
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true
          }
        });
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="relative h-[80vh] w-full flex items-center justify-center text-ivory overflow-hidden"
    >
      <div ref={imageContainerRef} className="absolute inset-0">
        <Image src={EditorialFull} alt="Luxury Editorial" className="w-full h-full" />
      </div>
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
