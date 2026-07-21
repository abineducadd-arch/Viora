import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Plus, Minus } from 'lucide-react';
import { Link } from 'react-router-dom';
import Image from '../components/Image';
import LifestyleMinimalist from '../assets/lifestyle/lifestyle-minimalist.webp';
import LifestyleClassicist from '../assets/lifestyle/lifestyle-classicist.webp';
import LifestyleMaximalist from '../assets/lifestyle/lifestyle-maximalist.webp';

gsap.registerPlugin(ScrollTrigger);

const looks = [
  {
    id: 1,
    image: LifestyleMinimalist,
    nailName: "Glazed Vanilla",
    title: "The Minimalist",
    description: "Refined pavé, a substantial band, and a classic signet. The definitive off-duty look.",
    items: [
      { name: "The Muse Stack", content: "A foundation of everyday elegance." },
      { name: "The Bold Band", content: "Substantial 18k gold for weight and presence." },
      { name: "Meridian Signet", content: "A modern take on a heritage silhouette." },
    ]
  },
  {
    id: 2,
    image: LifestyleClassicist,
    nailName: "Deep Crimson",
    title: "The Classicist",
    description: "An emerald-cut solitaire layered over a textured wide band.",
    items: [
      { name: "Everlasting Emerald", content: "Flawless clarity in a step-cut diamond." },
      { name: "The Essence", content: "A textured band to add dimension." },
      { name: "Trio Stack", content: "Three distinct bands harmonized." },
    ]
  },
  {
    id: 3,
    image: LifestyleMaximalist,
    nailName: "Almond French",
    title: "The Maximalist",
    description: "A triple-row eternity band paired with a ruby cocktail ring and a signature dome band.",
    items: [
      { name: "The Sovereign", content: "Three rows of brilliant-cut diamonds." },
      { name: "Lustrous Ruby", content: "A vibrant pop of crimson." },
      { name: "The Element", content: "A bold, sculptural dome ring." },
    ]
  }
];

const SignatureCollection = () => {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const cardsRef = useRef([]);

  const [openAccordion, setOpenAccordion] = useState({});

  const toggleAccordion = (lookId, itemIndex) => {
    setOpenAccordion(prev => ({
      ...prev,
      [`${lookId}-${itemIndex}`]: !prev[`${lookId}-${itemIndex}`]
    }));
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate text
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
            start: "top 70%",
          }
        }
      );

      // Animate cards
      gsap.fromTo(cardsRef.current,
        { y: 50, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 1.2,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 50%",
          }
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-24 md:py-32 bg-espresso text-ivory px-4">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        
        {/* Header Text */}
        <div className="text-center mb-16 md:mb-24 flex flex-col items-center" ref={textRef}>
          <h4 className="uppercase tracking-[0.2em] text-[10px] md:text-xs font-semibold text-gold mb-8">
            Styling The Collection
          </h4>
          <h2 className="text-4xl md:text-6xl lg:text-[5.5rem] font-serif font-light mb-1 leading-tight">
            The Art of the Stack.
          </h2>
          <h3 className="text-4xl md:text-6xl lg:text-[5.5rem] font-serif font-light italic mb-8 leading-tight">
            Three silhouettes. Infinite possibilities.
          </h3>
          <p className="text-ivory/70 text-sm md:text-base max-w-2xl leading-relaxed font-sans mt-4">
            An expression of personal style. Layer textures, mix metals, and define your own<br className="hidden md:block"/> silhouette.
          </p>
        </div>

        {/* Looks Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-8 w-full">
          {looks.map((look, index) => (
            <div 
              key={look.id}
              ref={el => cardsRef.current[index] = el}
              className="flex flex-col w-full"
            >
              {/* Image */}
              <div className="group relative aspect-[4/5] lg:aspect-[4/3] w-full overflow-hidden bg-espresso/50 mb-8">
                <Image 
                  src={look.image} 
                  alt={look.title}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                {/* Top Badge */}
                <div className="absolute top-4 left-4 md:top-6 md:left-6 bg-ivory text-espresso px-3 py-1.5 md:px-4 md:py-2 z-10">
                  <span className="uppercase tracking-[0.2em] text-[8px] md:text-[10px] font-semibold">Curated Look</span>
                </div>
                {/* Bottom Badge */}
                <div className="absolute bottom-4 left-4 md:bottom-6 md:left-6 bg-ivory text-espresso px-4 py-3 md:px-6 md:py-4 z-10 flex flex-col w-[200px]">
                  <span className="uppercase tracking-[0.2em] text-[9px] font-semibold mb-1 text-espresso/60">Nail</span>
                  <span className="font-serif italic text-base md:text-lg">{look.nailName}</span>
                </div>
              </div>

              {/* Text Content */}
              <div className="flex flex-col flex-1">
                <h3 className="text-3xl md:text-4xl font-serif font-light mb-4">{look.title}</h3>
                <p className="text-ivory/70 text-sm leading-relaxed font-sans mb-8 min-h-[3rem]">
                  {look.description}
                </p>

                {/* Accordion */}
                <div className="flex flex-col border-t border-ivory/20 mb-8">
                  {look.items.map((item, i) => {
                    const isOpen = openAccordion[`${look.id}-${i}`];
                    return (
                      <div key={i} className="border-b border-ivory/20">
                        <button 
                          onClick={() => toggleAccordion(look.id, i)}
                          className="w-full flex items-center justify-between py-4 text-left hover:text-gold transition-colors"
                        >
                          <span className="text-xs font-semibold tracking-wide font-sans">{item.name}</span>
                          {isOpen ? <Minus size={14} className="text-ivory/50" /> : <Plus size={14} className="text-ivory/50" />}
                        </button>
                        <div 
                          className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-24 opacity-100 pb-4' : 'max-h-0 opacity-0'}`}
                        >
                          <p className="text-xs text-ivory/60 font-sans">{item.content}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Button */}
                <Link 
                  to="/eternity"
                  className="mt-auto w-full text-center py-4 border border-ivory/30 text-xs uppercase tracking-widest font-semibold hover:bg-ivory hover:text-espresso hover:border-ivory transition-colors duration-300"
                >
                  Explore The Look
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SignatureCollection;
