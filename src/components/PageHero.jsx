import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from './Image';

gsap.registerPlugin(ScrollTrigger);

const PageHero = ({ eyebrow, title, subtitle, image, overlay = 'bg-espresso/30', light = false }) => {
  const heroRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (contentRef.current) {
        gsap.fromTo(contentRef.current.children,
          { y: 30, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 1, stagger: 0.15, ease: 'power3.out', delay: 0.1 }
        );
      }
    });
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative h-[60vh] md:h-[70vh] flex items-end pb-16 md:pb-24 px-4 lg:px-8 overflow-hidden"
    >
      <div className="absolute inset-0 z-0">
        <Image src={image} alt={title} className="w-full h-full" loading="eager" />
        <div className={`absolute inset-0 ${overlay}`} />
      </div>
      <div className="max-w-7xl mx-auto w-full relative z-10" ref={contentRef}>
        <p className={`uppercase tracking-[0.2em] text-[10px] font-semibold mb-4 ${light ? 'text-gold' : 'text-gold'}`}>
          {eyebrow}
        </p>
        <h1 className={`text-5xl md:text-6xl lg:text-7xl font-serif font-light leading-tight ${light ? 'text-ivory' : 'text-ivory'}`}>
          {title}
        </h1>
        {subtitle && (
          <p className="text-ivory/80 mt-4 text-sm md:text-base max-w-xl font-sans leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
};

export default PageHero;
