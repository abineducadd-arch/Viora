import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import Image from '../components/Image';
import BespokeHero from '../assets/hero/bespoke-hero.webp';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    number: "01",
    title: "The Consultation",
    description: "Begin with a private consultation with our master jewelers to discuss your vision, inspirations, and the story you wish to tell."
  },
  {
    number: "02",
    title: "Design & Sketches",
    description: "Our artisans translate your ideas into detailed sketches and 3D renderings, refining every curve and setting until it meets your exact desires."
  },
  {
    number: "03",
    title: "Stone Selection",
    description: "Hand-select from our vault of ethically sourced, GIA-certified diamonds and rare gemstones, each chosen for exceptional brilliance."
  },
  {
    number: "04",
    title: "Master Craftsmanship",
    description: "In our New York studio, the piece is meticulously forged, set, and polished by hand over several weeks, ensuring uncompromising quality."
  }
];

const BespokeProcess = () => {
  const containerRef = useRef(null);
  const imageRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Image Parallax Reveal
      gsap.fromTo(imageRef.current,
        { scale: 1.1, clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)" },
        {
          scale: 1,
          clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
          duration: 1.5,
          ease: "power3.inOut",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
          }
        }
      );

      // Stagger Steps
      const stepElements = gsap.utils.toArray('.process-step');
      gsap.fromTo(stepElements,
        { y: 30, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: contentRef.current,
            start: "top 75%",
          }
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-24 md:py-32 px-4 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        
        {/* Left: Editorial Image */}
        <div className="relative h-[600px] lg:h-[800px] w-full overflow-hidden">
          <div ref={imageRef} className="absolute inset-0">
            <Image 
              src={BespokeHero} 
              alt="Bespoke Process" 
              className="w-full h-full" 
            />
          </div>
        </div>

        {/* Right: Timeline Content */}
        <div ref={contentRef} className="flex flex-col">
          <div className="mb-12 process-step">
            <h4 className="uppercase tracking-widest text-xs font-semibold text-gold mb-4">Bespoke Design</h4>
            <h2 className="text-4xl md:text-5xl font-serif font-light mb-6 leading-tight">
              Crafted for Your Story.
            </h2>
            <p className="text-espresso/70 text-sm md:text-base max-w-md leading-relaxed">
              Every bespoke commission is a collaborative journey. From the first sketch to the final polish, we create heirlooms that are distinctly yours.
            </p>
          </div>

          <div className="flex flex-col gap-8 relative border-l border-espresso/10 pl-8 ml-2">
            {steps.map((step, index) => (
              <div key={index} className="process-step relative">
                {/* Dot */}
                <div className="absolute -left-[37px] top-1 w-2 h-2 rounded-full bg-gold"></div>
                
                <span className="text-gold font-serif text-sm italic mb-2 block">{step.number}</span>
                <h3 className="text-xl font-serif mb-2">{step.title}</h3>
                <p className="text-espresso/70 text-sm leading-relaxed max-w-sm">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-16 process-step">
            <button className="group flex items-center gap-4 text-sm font-semibold uppercase tracking-widest hover:text-gold transition-colors duration-300">
              <span className="relative">
                Start Your Commission
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-gold transition-all duration-300 group-hover:w-full"></span>
              </span>
              <ArrowRight size={18} className="transform group-hover:translate-x-1 transition-transform duration-300" />
            </button>
          </div>
        </div>
        
      </div>
    </section>
  );
};

export default BespokeProcess;
