import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import PageLayout from '../components/PageLayout';
import { Heart } from 'lucide-react';

// Visual Assets
import heroImg from '../assets/wedding-bands/pave/hero.png';
import product1 from '../assets/wedding-bands/pave/product-1.png';
import product2 from '../assets/wedding-bands/pave/product-2.png';
import product3 from '../assets/wedding-bands/pave/product-3.png';
import craftsmanshipImg from '../assets/wedding-bands/pave/craftsmanship.png';
import stack1 from '../assets/wedding-bands/pave/stack-1.png';
import stack2 from '../assets/wedding-bands/pave/stack-2.png';

const PaveBandsPage = () => {
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const { showToast } = useToast();

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const heroImageRef = useRef(null);
  const productsRef = useRef(null);

  // Parallax Scroll Effect on Hero Image
  useEffect(() => {
    const handleScroll = () => {
      const scroll = window.pageYOffset;
      if (heroImageRef.current) {
        heroImageRef.current.style.transform = `translateY(${scroll * 0.1}px) scale(${1.05 + scroll * 0.0001})`;
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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

  // Product Data
  const products = [
    {
      id: 'pave-eternity-band',
      name: 'The Eternity Band',
      price: 4200,
      slug: 'the-eternity-band',
      specs: 'Yellow Gold • 1.5 Carat',
      material: '18k Yellow Gold',
      images: [product1]
    },
    {
      id: 'pave-triple-row-band',
      name: 'Triple Row Pavé',
      price: 8900,
      slug: 'triple-row-pave',
      specs: 'Platinum • 2.8 Carat',
      material: 'Platinum',
      images: [product2]
    },
    {
      id: 'pave-rose-twisted-band',
      name: 'Rosé Twisted Band',
      price: 3500,
      slug: 'rose-twisted-band',
      specs: 'Rose Gold • 0.8 Carat',
      material: '18k Rose Gold',
      images: [product3]
    }
  ];

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!newsletterEmail) {
      showToast('Please enter a valid email address.', 'error');
      return;
    }
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      showToast('Your private viewing invitation request has been received.', 'success');
      setNewsletterEmail('');
    }, 1500);
  };

  const handleExploreClick = () => {
    productsRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <PageLayout>
      <Helmet>
        <title>Pavé Bands | VIORA</title>
        <meta name="description" content="Discover Viora's Pavé Bands collection — a continuous river of light meticulously set by hand." />
      </Helmet>

      {/* Hero Section */}
      <section className="relative min-h-[870px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div 
            ref={heroImageRef}
            className="w-full h-full bg-cover bg-center scale-105 transform transition-transform duration-[2000ms]" 
            style={{ backgroundImage: `url(${heroImg})` }}
          ></div>
          <div className="absolute inset-0 bg-black/5"></div>
        </div>
        <div className="relative z-10 px-margin-desktop max-w-container-max mx-auto w-full reveal-up">
          <div className="max-w-2xl bg-surface/80 backdrop-blur-md p-12 md:p-20">
            <nav className="mb-6">
              <span className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant italic">High Jewelry &gt; Wedding Bands</span>
            </nav>
            <h1 className="font-display-xl text-display-xl mb-8 leading-[1.1]">The Brilliance <br /> of Pavé</h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-10 max-w-md">
              Meticulously set by hand, our pavé bands represent the pinnacle of artisanal precision. Each diamond is selected for its exceptional fire, creating a continuous river of light.
            </p>
            <button 
              onClick={handleExploreClick}
              className="px-12 py-4 border border-primary font-label-sm text-label-sm uppercase tracking-widest hover:bg-primary hover:text-on-primary transition-all duration-500 cursor-pointer"
            >
              Explore Collection
            </button>
          </div>
        </div>
      </section>

      {/* Product Grid Section */}
      <section ref={productsRef} className="py-section-gap px-margin-desktop max-w-container-max mx-auto scroll-mt-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-y-24 gap-x-12">
          {products.map((product, idx) => {
            const isWish = isWishlisted(product.id);
            return (
              <div 
                key={product.id}
                className={`group cursor-pointer reveal-up ${idx === 1 ? 'md:translate-y-16' : ''}`}
                style={{ transitionDelay: `${idx * 150}ms` }}
              >
                <div className="relative overflow-hidden aspect-[4/5] mb-8 bg-surface-container-low transition-colors duration-500 group-hover:bg-surface-container">
                  <Link to={`/product/${product.slug}`}>
                    <img 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                      src={product.images[0]}
                      alt={product.name}
                      loading="lazy"
                    />
                  </Link>

                  {/* Wishlist Heart Overlay */}
                  <button 
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      toggleWishlist(product);
                    }}
                    className="absolute top-4 right-4 p-2 bg-surface/80 hover:bg-surface hover:scale-105 rounded-full transition-all duration-300 text-primary z-10 cursor-pointer"
                    aria-label="Add to Wishlist"
                  >
                    <Heart size={16} fill={isWish ? 'currentColor' : 'none'} className={isWish ? 'text-gold' : 'text-primary'} />
                  </button>

                  {/* Add to Cart Overlay */}
                  <div 
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      addToCart(product, null, 1);
                    }}
                    className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-primary bg-surface/95 p-3 hover:bg-primary hover:text-on-primary transition-all duration-300 shadow-md">
                      add
                    </span>
                  </div>
                </div>
                <div className="text-center">
                  <h3 className="font-headline-md text-headline-md mb-2">{product.name}</h3>
                  <p className="font-label-sm text-label-sm uppercase text-on-surface-variant tracking-widest mb-2">{product.specs}</p>
                  <p className="font-body-md text-body-md">${product.price.toLocaleString()}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Craftsmanship Section (Asymmetric) */}
      <section className="py-section-gap bg-surface-container-low overflow-hidden mt-16 lg:mt-32">
        <div className="max-w-container-max mx-auto px-margin-desktop grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
          <div className="lg:col-span-5 z-10 order-2 lg:order-1 reveal-up">
            <div className="p-8 md:p-16 bg-surface border border-outline-variant/20 lg:-mr-20 relative shadow-sm">
              <span className="font-label-sm text-label-sm uppercase text-secondary tracking-[0.3em] block mb-6">The Atelier</span>
              <h2 className="font-headline-lg text-headline-lg mb-8">Artistry in <br /> Miniature</h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-8">
                In our Parisian workshop, each diamond is placed under a microscope, held by nearly invisible beads of precious metal. This technique, known as pavé—the French word for "paved"—ensures a surface that feels liquid to the touch.
              </p>
              <Link 
                to="/bespoke" 
                className="inline-block group text-primary font-label-sm text-label-sm uppercase tracking-widest"
              >
                The Crafting Process
                <span className="block h-[1px] w-full bg-primary origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></span>
              </Link>
            </div>
          </div>
          <div className="lg:col-span-7 order-1 lg:order-2 reveal-up">
            <div className="aspect-[16/9] lg:aspect-auto lg:h-[600px] relative">
              <img 
                className="w-full h-full object-cover grayscale opacity-90" 
                src={craftsmanshipImg}
                alt=" Parisian atelier setting micro-diamonds under microscope"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Vault View / Stacking Inspiration */}
      <section className="py-section-gap px-margin-desktop max-w-container-max mx-auto">
        <div className="text-center mb-20 reveal-up">
          <h2 className="font-headline-lg text-headline-lg mb-4">Curated Stacks</h2>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-lg mx-auto">Create a signature look by layering textures, metals, and diamond weights.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Stack 1 */}
          <div className="relative group overflow-hidden reveal-up">
            <img 
              className="w-full h-[500px] object-cover transition-transform duration-1000 group-hover:scale-105" 
              src={stack1}
              alt="Model wearing curated rings stack"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
              <button 
                onClick={handleExploreClick}
                className="bg-surface px-8 py-3 font-label-sm text-label-sm uppercase tracking-widest hover:bg-primary hover:text-on-primary transition-all duration-300 cursor-pointer"
              >
                Shop the Look
              </button>
            </div>
          </div>
          {/* Stack 2 */}
          <div className="relative group overflow-hidden reveal-up" style={{ transitionDelay: '150ms' }}>
            <img 
              className="w-full h-[500px] object-cover transition-transform duration-1000 group-hover:scale-105" 
              src={stack2}
              alt="Flatlay of platinum diamond eternity bands"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
              <button 
                onClick={handleExploreClick}
                className="bg-surface px-8 py-3 font-label-sm text-label-sm uppercase tracking-widest hover:bg-primary hover:text-on-primary transition-all duration-300 cursor-pointer"
              >
                Shop the Look
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter / Invitation */}
      <section className="py-section-gap border-t border-outline-variant/10">
        <div className="max-w-xl mx-auto px-margin-mobile text-center reveal-up">
          <h2 className="font-headline-md text-headline-md mb-6">A Private Viewing</h2>
          <p className="font-body-md text-body-md text-on-surface-variant mb-10">Sign up to receive early access to our High Jewelry archives and invitations to private atelier events.</p>
          
          {submitted ? (
            <div className="p-6 bg-surface-container-low border border-outline-variant/30 text-primary font-body-md">
              <span className="material-symbols-outlined text-gold text-2xl mb-2 block">mark_email_read</span>
              Thank you. Your request for an invitation to our private viewings has been recorded.
            </div>
          ) : (
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col gap-6">
              <div className="relative">
                <input 
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="EMAIL ADDRESS"
                  className="w-full bg-transparent border-0 border-b border-outline py-4 font-label-sm text-label-sm focus:ring-0 focus:border-primary transition-colors placeholder:text-outline-variant uppercase text-center focus:outline-none"
                />
              </div>
              <button 
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-primary text-on-primary font-label-sm text-label-sm uppercase tracking-[0.2em] hover:opacity-90 transition-opacity cursor-pointer disabled:bg-on-surface-variant/50 flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <span className="animate-spin border-2 border-white/30 border-t-white rounded-full w-4 h-4"></span>
                    Requesting...
                  </>
                ) : 'Request Invitation'}
              </button>
            </form>
          )}
        </div>
      </section>
    </PageLayout>
  );
};

export default PaveBandsPage;
