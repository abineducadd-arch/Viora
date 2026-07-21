import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { products } from '../data/products';
import ProductGrid from '../components/ProductGrid';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const featuredProducts = products.filter(p => p.featured);

const FeaturedProducts = () => {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (headerRef.current) {
        gsap.fromTo(headerRef.current.children,
          { y: 20, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out',
            scrollTrigger: { trigger: headerRef.current, start: 'top 80%' } }
        );
      }
    });
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="pb-24 md:pb-32 bg-ivory text-espresso px-4 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div ref={headerRef} className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
          <div>
            <h4 className="uppercase tracking-widest text-xs font-semibold text-gold mb-4">Most Coveted</h4>
            <h2 className="text-4xl md:text-5xl font-serif font-light">The Edit.</h2>
          </div>
          <Link
            to="/eternity"
            className="group flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.15em] hover:text-gold transition-colors duration-300 pb-1 border-b border-espresso hover:border-gold"
          >
            VIEW ALL <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
        <ProductGrid products={featuredProducts} columns={4} />
      </div>
    </section>
  );
};

export default FeaturedProducts;
