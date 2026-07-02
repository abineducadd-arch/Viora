import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SignatureCollection = () => {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(imageRef.current,
        { clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)" },
        {
          clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
          duration: 1.5,
          ease: "power3.inOut",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 70%",
          }
        }
      );

      gsap.fromTo(textRef.current.children,
        { y: 30, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 1,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 60%",
          }
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-24 md:py-32 bg-espresso text-ivory px-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12 lg:gap-24">
        
        <div className="w-full md:w-1/2" ref={textRef}>
          <h4 className="uppercase tracking-widest text-xs font-semibold text-gold mb-6">The Icons</h4>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-light mb-8 leading-tight">
            The Signature Collection
          </h2>
          <p className="text-ivory/70 text-sm md:text-base mb-12 max-w-md leading-relaxed font-sans">
            Bold, architectural, and timeless. The Signature Collection redefines modern luxury with interlocking motifs that symbolize eternal bonds and uncompromising strength.
          </p>
          <button className="bg-transparent border border-ivory text-ivory px-8 py-4 uppercase tracking-widest text-xs font-semibold hover:bg-ivory hover:text-espresso transition-colors duration-500">
            Explore The Icons
          </button>
        </div>

        <div className="w-full md:w-1/2">
          <div 
            ref={imageRef}
            className="aspect-[4/5] w-full bg-cover bg-center"
            style={{ backgroundImage: "url('https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=1200&auto=format&fit=crop')" }}
          ></div>
        </div>

      </div>
    </section>
  );
};

export default SignatureCollection;
