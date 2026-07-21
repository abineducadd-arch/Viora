import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import PageLayout from '../components/PageLayout';
import { Heart } from 'lucide-react';

// Visual Assets
import heroImg from '../assets/solitaire/hero.png';
import anatomyImg from '../assets/solitaire/anatomy.png';
import roundBrilliantImg from '../assets/solitaire/round_brilliant.png';
import ovalAtelierImg from '../assets/solitaire/oval_atelier.png';
import pearCutImg from '../assets/solitaire/pear_cut.png';
import atelierBg from '../assets/solitaire/atelier_bg.png';

const SolitairePage = () => {
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const { showToast } = useToast();

  const productsRef = useRef(null);

  // Reveal-on-scroll Intersection Observer using standard .reveal-up class
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal-up');
    revealElements.forEach(el => observer.observe(el));

    // Smooth reveal on load
    revealElements.forEach((el, index) => {
      setTimeout(() => {
        el.classList.add('active');
      }, index * 100);
    });

    return () => {
      revealElements.forEach(el => observer.unobserve(el));
    };
  }, []);

  const shapes = [
    {
      id: 'solitaire-round-brilliant',
      name: 'The Round Brilliant',
      price: 12500,
      slug: 'the-round-brilliant',
      specs: 'Round Cut • Solitaire',
      material: '18k Yellow Gold',
      images: [roundBrilliantImg]
    },
    {
      id: 'solitaire-oval-atelier',
      name: 'The Oval Atelier',
      price: 14200,
      slug: 'the-oval-atelier',
      specs: 'Oval Cut • Solitaire',
      material: '18k Rose Gold',
      images: [ovalAtelierImg]
    },
    {
      id: 'solitaire-pear-cut',
      name: 'The Pear Cut',
      price: 11800,
      slug: 'the-pear-cut',
      specs: 'Pear Cut • Solitaire',
      material: 'Platinum',
      images: [pearCutImg]
    }
  ];

  const handleExploreClick = () => {
    productsRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleRequestViewing = () => {
    showToast('A consultation concierge will contact you to arrange your private salon viewing.', 'success');
  };

  return (
    PageLayout && (
      <PageLayout>
        <Helmet>
          <title>Solitaire Collection | VIORA</title>
          <meta name="description" content="Explore Viora's Solitaire collection — a celebration of absolute purity and architectural stone alignment." />
        </Helmet>

        {/* Hero Section */}
        <section className="relative min-h-[921px] flex flex-col lg:flex-row items-center overflow-hidden px-margin-desktop py-gutter bg-surface">
          <div className="w-full lg:w-1/2 flex flex-col justify-center z-10 reveal-up">
            <span className="font-label-sm text-label-sm text-secondary mb-4 tracking-[0.3em] uppercase">Collection 2024</span>
            <h2 className="font-display-xl text-display-xl mb-6 leading-[1.1]">The Singular <br /> Promise</h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-md mb-12 italic">
              A celebration of absolute purity. Our signature emerald-cut solitaire represents the pinnacle of Viora craftsmanship—a singular stone, an eternal devotion.
            </p>
            <div className="flex gap-gutter">
              <button 
                onClick={handleExploreClick}
                className="btn-luxury px-12 py-4 border border-primary font-label-sm text-label-sm uppercase tracking-widest hover:bg-primary hover:text-on-primary transition-all duration-500 cursor-pointer"
              >
                Explore Collection
              </button>
            </div>
          </div>
          <div className="w-full lg:w-1/2 mt-12 lg:mt-0 relative h-[600px] flex items-center justify-center reveal-up" style={{ transitionDelay: '150ms' }}>
            <div className="absolute inset-0 bg-surface-container-low/50 scale-110 -z-10 blur-3xl rounded-full"></div>
            <img 
              className="w-full h-full object-contain drop-shadow-2xl transition-transform duration-700 hover:scale-105" 
              src={heroImg} 
              alt="Viora emerald-cut diamond ring set in platinum" 
            />
          </div>
        </section>

        {/* The Anatomy Section */}
        <section className="py-section-gap px-margin-desktop max-w-container-max mx-auto border-t border-outline-variant/10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
            <div className="lg:col-span-5 reveal-up">
              <h3 className="font-headline-lg text-headline-lg mb-8">The Anatomy of a Solitaire</h3>
              <p className="font-body-md text-body-md text-on-surface-variant mb-12">
                At Viora, the architecture of the ring is as vital as the stone it cradles. We prioritize structural minimalism to ensure the diamond remains the undisputed protagonist of the narrative.
              </p>
              <ul className="space-y-8">
                <li className="group">
                  <span className="block font-label-sm text-label-sm text-primary mb-2 tracking-widest uppercase">I. The Proportions</span>
                  <p className="text-on-surface-variant opacity-70 group-hover:opacity-100 transition-opacity">Mathematical precision in step-cutting for depth and clarity.</p>
                </li>
                <li className="group">
                  <span className="block font-label-sm text-label-sm text-primary mb-2 tracking-widest uppercase">II. The Band</span>
                  <p className="text-on-surface-variant opacity-70 group-hover:opacity-100 transition-opacity">Slender, hand-polished bands designed to vanish against the skin.</p>
                </li>
                <li className="group">
                  <span className="block font-label-sm text-label-sm text-primary mb-2 tracking-widest uppercase">III. The Setting</span>
                  <p className="text-on-surface-variant opacity-70 group-hover:opacity-100 transition-opacity">Invisibly low profile to enhance wearability and modern elegance.</p>
                </li>
              </ul>
            </div>
            <div className="lg:col-start-7 lg:col-span-6 relative aspect-square bg-surface-container overflow-hidden mt-12 lg:mt-0 reveal-up" style={{ transitionDelay: '200ms' }}>
              <img 
                className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105" 
                src={anatomyImg} 
                alt="Blue sapphire solitaire ring in vintage velvet ring box"
                loading="lazy"
              />
            </div>
          </div>
        </section>

        {/* Product Shapes Grid */}
        <section ref={productsRef} className="py-section-gap bg-surface scroll-mt-20">
          <div className="px-margin-desktop max-w-container-max mx-auto mb-20 text-center reveal-up">
            <h2 className="font-headline-md text-headline-md mb-4 italic">Refined Geometries</h2>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-xl mx-auto">Selected for their unique fire and heritage, these shapes define the Viora silhouette.</p>
          </div>
          <div className="px-margin-desktop max-w-container-max mx-auto grid grid-cols-1 md:grid-cols-3 gap-gutter">
            {shapes.map((shape, idx) => {
              const isWish = isWishlisted(shape.id);
              return (
                <div 
                  key={shape.id} 
                  className={`flex flex-col items-center group cursor-pointer reveal-up ${idx === 1 ? 'md:translate-y-16' : ''}`}
                  style={{ transitionDelay: `${idx * 150}ms` }}
                >
                  <div className="w-full aspect-[4/5] bg-surface-container-low mb-8 flex items-center justify-center overflow-hidden relative">
                    <Link to={`/product/${shape.slug}`} className="w-2/3 flex justify-center">
                      <img 
                        className="w-full object-contain transition-transform duration-700 group-hover:scale-110" 
                        src={shape.images[0]} 
                        alt={shape.name}
                        loading="lazy"
                      />
                    </Link>

                    {/* Wishlist Trigger */}
                    <button 
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        toggleWishlist(shape);
                      }}
                      className="absolute top-4 right-4 p-2 bg-surface/80 hover:bg-surface rounded-full transition-all duration-300 text-primary z-10 cursor-pointer"
                    >
                      <Heart size={16} fill={isWish ? 'currentColor' : 'none'} className={isWish ? 'text-gold' : 'text-primary'} />
                    </button>

                    {/* Add to Cart Overlay */}
                    <div 
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        addToCart(shape, null, 1);
                      }}
                      className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-primary bg-surface/95 p-3 hover:bg-primary hover:text-on-primary transition-all duration-300 shadow-md">
                        add
                      </span>
                    </div>
                  </div>
                  <span className="font-label-sm text-label-sm tracking-widest mb-2 uppercase">{shape.name}</span>
                  <span className="text-on-surface-variant text-sm italic">From ${shape.price.toLocaleString()}</span>
                  <Link 
                    to={`/product/${shape.slug}`}
                    className="mt-4 opacity-0 group-hover:opacity-100 transition-all duration-300 font-label-sm text-label-sm border-b border-primary uppercase"
                  >
                    View Details
                  </Link>
                </div>
              );
            })}
          </div>
        </section>

        {/* Private viewings / CTA */}
        <section className="relative h-[819px] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              className="w-full h-full object-cover grayscale opacity-20 transform scale-105" 
              src={atelierBg} 
              alt="Atelier background"
            />
            <div className="absolute inset-0 bg-black/5"></div>
          </div>
          <div className="relative z-10 text-center px-margin-mobile reveal-up">
            <h2 className="font-display-xl text-headline-lg md:text-display-xl mb-8">A Private Invitation</h2>
            <p className="font-body-lg text-body-lg max-w-2xl mx-auto mb-12 opacity-80">
              Discover the collection in the intimacy of our private salon. Every consultation is a bespoke journey into the heart of Viora.
            </p>
            <div className="flex flex-col md:flex-row gap-gutter justify-center items-center">
              <button 
                onClick={handleRequestViewing}
                className="px-16 py-5 bg-primary text-on-primary font-label-sm text-label-sm uppercase tracking-[0.2em] hover:bg-opacity-90 transition-all cursor-pointer border border-primary"
              >
                Request Viewing
              </button>
              <button 
                onClick={() => showToast('Viora Atelier concierge hotline: +1 (800) 555-0192', 'info')}
                className="font-label-sm text-label-sm uppercase tracking-[0.2em] border-b border-primary pb-1 hover:opacity-75 transition-all cursor-pointer"
              >
                Contact Atelier
              </button>
            </div>
          </div>
        </section>
      </PageLayout>
    )
  );
};

export default SolitairePage;
