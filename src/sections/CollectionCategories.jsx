import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ArrowRight } from 'lucide-react';

const tabs = [
  "ALL", "ETERNITY RINGS", "WEDDING BANDS", "WIDE BANDS", 
  "RARE GEMSTONES", "STACKABLES", "SIGNETS", "PAVÉ", "THREE-STONE"
];

const CollectionCategories = () => {
  const scrollContainerRef = useRef(null);
  const scrollThumbRef = useRef(null);

  useEffect(() => {
    // Simple custom scrollbar sync logic
    const container = scrollContainerRef.current;
    const thumb = scrollThumbRef.current;
    
    if (!container || !thumb) return;

    const handleScroll = () => {
      const scrollPercentage = container.scrollLeft / (container.scrollWidth - container.clientWidth);
      // Thumb width is roughly 20%, max translation is 400%
      const maxTranslate = 400; 
      gsap.set(thumb, { xPercent: scrollPercentage * maxTranslate });
    };

    container.addEventListener('scroll', handleScroll);
    return () => container.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="pt-24 md:pt-32 pb-8 bg-ivory text-espresso px-4 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h4 className="uppercase tracking-[0.2em] text-[10px] font-semibold text-[#C5A059] mb-4">
              OUR COLLECTIONS
            </h4>
            <h2 className="text-5xl md:text-6xl font-serif font-light leading-none">
              Vows made eternal.
            </h2>
          </div>
          <button className="group flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.15em] hover:text-[#C5A059] transition-colors duration-300 pb-1 border-b border-espresso hover:border-[#C5A059]">
            EXPLORE THE FULL COLLECTION
            <ArrowRight size={14} className="transform group-hover:translate-x-1 transition-transform duration-300" />
          </button>
        </div>

        {/* Tabs */}
        <div className="relative mb-8">
          <div 
            ref={scrollContainerRef}
            className="flex gap-2 overflow-x-auto hide-scrollbar pb-4 cursor-grab active:cursor-grabbing"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {tabs.map((tab, i) => (
              <button 
                key={tab} 
                className={`shrink-0 px-6 py-3 text-[10px] uppercase tracking-[0.15em] font-semibold transition-colors
                  ${i === 0 ? 'bg-espresso text-ivory border border-espresso' : 'bg-transparent text-espresso/70 border border-espresso/20 hover:border-espresso hover:text-espresso'}`}
              >
                {tab}
              </button>
            ))}
          </div>
          
          {/* Custom Scrollbar */}
          <div className="w-full h-3 bg-black/20 rounded-full flex items-center p-[2px]">
            <div 
              ref={scrollThumbRef}
              className="h-full w-1/5 bg-espresso/60 rounded-full cursor-pointer hover:bg-espresso transition-colors"
            ></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CollectionCategories;
