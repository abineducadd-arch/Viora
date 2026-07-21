import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';
import Image from '../components/Image';
import StackPortrait01 from '../assets/lifestyle/stack-portrait-01.webp';
import StackPortrait02 from '../assets/lifestyle/stack-portrait-02.webp';
import RingDetail01 from '../assets/lifestyle/ring-detail-01.webp';
import RingDetail02 from '../assets/lifestyle/ring-detail-02.webp';

gsap.registerPlugin(ScrollTrigger);

const StackBuilder = () => {
  const containerRef = useRef(null);
  const leftRef = useRef(null);
  const rightRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Left content fade up
      gsap.fromTo(leftRef.current.children,
        { y: 30, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 1,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 70%",
          }
        }
      );

      // Right images stagger fade up with slight parallax
      const images = rightRef.current.querySelectorAll('.parallax-img');
      gsap.fromTo(images,
        { y: 60, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 1.2,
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
    <section ref={containerRef} className="py-24 md:py-32 bg-ivory text-espresso px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-start gap-16 lg:gap-24">
        
        {/* Left Side Content */}
        <div className="w-full lg:w-1/2 flex flex-col" ref={leftRef}>
          <h4 className="uppercase tracking-widest text-[10px] font-semibold text-gold mb-6">
            Design Your Forever
          </h4>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-serif font-light mb-6 leading-tight">
            Build the <br/> perfect stack.
          </h2>
          <p className="text-espresso/70 text-sm md:text-base leading-relaxed max-w-md mb-12 font-sans">
            Pair a solitaire engagement with a contoured eternity. Layer slim pavé over a classic gold band. Our consultants will guide you through our collection — via private consultation in our New York studio or at your convenience.
          </p>

          <div className="flex flex-col mb-12">
            {/* Step 1 */}
            <div className="flex gap-6 py-6 border-b border-espresso/10">
              <span className="font-serif text-3xl font-light text-espresso/40">01</span>
              <div>
                <h3 className="font-serif italic text-xl md:text-2xl mb-2">Choose your center stone</h3>
                <p className="text-xs text-espresso/60 font-sans">Round, oval, emerald, or cushion.</p>
              </div>
            </div>
            
            {/* Step 2 */}
            <div className="flex gap-6 py-6 border-b border-espresso/10">
              <span className="font-serif text-3xl font-light text-espresso/40">02</span>
              <div>
                <h3 className="font-serif italic text-xl md:text-2xl mb-2">Select your metal</h3>
                <p className="text-xs text-espresso/60 font-sans">Platinum, 18k yellow, white, or rose gold.</p>
              </div>
            </div>
            
            {/* Step 3 */}
            <div className="flex gap-6 py-6 border-b border-espresso/10">
              <span className="font-serif text-3xl font-light text-espresso/40">03</span>
              <div>
                <h3 className="font-serif italic text-xl md:text-2xl mb-2">Engrave your vow</h3>
                <p className="text-xs text-espresso/60 font-sans">Hand-engraved in our New York studio.</p>
              </div>
            </div>
          </div>

          <div>
            <Link to="/bespoke" className="inline-block bg-espresso text-ivory px-10 py-4 text-xs uppercase tracking-widest font-semibold hover:bg-gold transition-colors duration-300">
              Start Your Bespoke Ring
            </Link>
          </div>
        </div>

        {/* Right Side Images Collage */}
        <div className="w-full lg:w-1/2" ref={rightRef}>
          <div className="grid grid-cols-2 gap-4 md:gap-8">
            {/* Column 1 */}
            <div className="flex flex-col gap-4 md:gap-8 mt-0 lg:-mt-12">
              <div className="parallax-img aspect-[4/5] bg-espresso/5 overflow-hidden">
                <Image 
                  src={StackPortrait01} 
                  alt="Styling process" 
                  className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
                />
              </div>
              <div className="parallax-img aspect-square bg-espresso/5 overflow-hidden">
                <Image 
                  src={StackPortrait02} 
                  alt="Portrait with jewelry" 
                  className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
                />
              </div>
            </div>
            
            {/* Column 2 */}
            <div className="flex flex-col gap-4 md:gap-8 pt-12 md:pt-24 lg:pt-32">
              <div className="parallax-img aspect-square bg-espresso/5 overflow-hidden">
                <Image 
                  src={RingDetail01} 
                  alt="Ring details" 
                  className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
                />
              </div>
              <div className="parallax-img aspect-[4/5] bg-espresso/5 overflow-hidden">
                <Image 
                  src={RingDetail02} 
                  alt="Stacked rings" 
                  className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default StackBuilder;
