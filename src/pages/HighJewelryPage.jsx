import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { useToast } from '../context/ToastContext';
import PageLayout from '../components/PageLayout';

// Visual Assets
import heroImg from '../assets/high-jewelry/hero.png';
import emeraldNocturneImg from '../assets/high-jewelry/emerald_nocturne.png';
import rubyImg from '../assets/high-jewelry/ruby.png';
import sapphireImg from '../assets/high-jewelry/sapphire.png';
import yellowDiamondImg from '../assets/high-jewelry/yellow_diamond.png';
import atelierVaultImg from '../assets/high-jewelry/atelier_vault.png';
import workbenchImg from '../assets/high-jewelry/workbench.png';

const HighJewelryPage = () => {
  const { showToast } = useToast();
  
  const heroImageRef = useRef(null);
  const masterpieceRef = useRef(null);

  // Parallax Scroll Effect on Hero Image
  useEffect(() => {
    const handleScroll = () => {
      const scroll = window.pageYOffset;
      if (heroImageRef.current) {
        heroImageRef.current.style.transform = `translateY(${scroll * 0.12}px) scale(${1.03 + scroll * 0.0001})`;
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

  const handleRequestViewing = () => {
    showToast('Viewing request submitted. An estate consultant will verify your schedule shortly.', 'success');
  };

  const handleDetailsClick = (title) => {
    showToast(`Archival blueprints and dossier for "${title}" loaded.`, 'info');
  };

  return (
    <PageLayout>
      <Helmet>
        <title>High Jewelry | VIORA</title>
        <meta name="description" content="Discover Viora's High Jewelry masterpieces of light and shadow, Colombian emeralds, and Pigeon-blood rubies." />
      </Helmet>

      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden bg-primary-container">
        <div className="absolute inset-0 z-0">
          <div 
            ref={heroImageRef}
            className="w-full h-full bg-cover bg-center opacity-70 scale-105 transform transition-transform duration-[2000ms]"
            style={{ backgroundImage: `url(${heroImg})` }}
          ></div>
          <div className="absolute inset-0 bg-black/10"></div>
        </div>
        <div className="relative z-10 text-center px-margin-mobile reveal-up">
          <span className="font-label-sm text-label-sm text-surface tracking-[0.3em] block mb-gutter">HIGH JEWELRY</span>
          <h1 className="font-display-xl text-display-xl text-surface mb-gutter leading-tight">Masterpieces of <br /><span className="italic">Light &amp; Shadow</span></h1>
          <div className="flex justify-center gap-gutter pt-unit">
            <Link 
              to="/the-archive"
              className="px-gutter py-4 border border-surface text-surface font-label-sm text-label-sm hover:bg-surface hover:text-primary transition-all duration-500 cursor-pointer uppercase tracking-widest inline-block"
            >
              Explore the Archive
            </Link>
          </div>
        </div>
      </section>

      {/* The Masterpiece Series: Asymmetric Layout */}
      <section ref={masterpieceRef} className="py-section-gap px-margin-desktop max-w-container-max mx-auto overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
          <div className="col-span-12 lg:col-span-5 reveal-up">
            <span className="font-label-sm text-label-sm text-secondary block mb-4 uppercase tracking-widest">The Masterpiece Series</span>
            <h2 className="font-headline-lg text-headline-lg mb-gutter">The Midnight <br />Emerald Nocturne</h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-gutter max-w-md">
              Unearthed from the legendary mines of Colombia, this 12-carat vivid green emerald is set within a labyrinth of micro-pave diamonds and hand-carved noir gold. A testament to six hundred hours of meticulous craftsmanship.
            </p>
            <button 
              onClick={() => handleDetailsClick('The Midnight Emerald Nocturne')}
              className="font-label-sm text-label-sm text-primary border-b border-primary hover:opacity-60 transition-opacity pb-1 uppercase tracking-widest cursor-pointer"
            >
              View Piece Details
            </button>
          </div>
          <div className="col-span-12 lg:col-span-7 relative mt-12 lg:mt-0 reveal-up" style={{ transitionDelay: '200ms' }}>
            <div className="aspect-[4/5] bg-surface-container overflow-hidden">
              <img 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-[2000ms] ease-out" 
                src={emeraldNocturneImg} 
                alt="12-carat vivid green emerald set in carved gold"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Heritage Gemstones: Bento Grid */}
      <section className="bg-surface-container-low py-section-gap">
        <div className="px-margin-desktop max-w-container-max mx-auto">
          <div className="text-center mb-24 reveal-up">
            <h2 className="font-display-xl text-display-xl mb-4 italic">Heritage Gemstones</h2>
            <p className="font-label-sm text-label-sm text-on-surface-variant tracking-widest uppercase">Rare Provenance &amp; Exceptional Quality</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            {/* Gem 1 */}
            <div className="group cursor-pointer reveal-up">
              <div className="aspect-[1/1] overflow-hidden mb-gutter border border-outline-variant/10">
                <img 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" 
                  src={rubyImg} 
                  alt="Crimson pigeon-blood ruby gemstone in gold setting"
                  loading="lazy"
                />
              </div>
              <h3 className="font-headline-md text-headline-md mb-2">The Crimson Pulse</h3>
              <p className="font-label-sm text-label-sm text-secondary mb-4 uppercase">Burmese Ruby</p>
              <p className="font-body-md text-body-md text-on-surface-variant line-clamp-2">A vivid, unheated pigeon-blood ruby of remarkable clarity, sourced from the Mogok Valley.</p>
            </div>
            
            {/* Gem 2 */}
            <div className="group cursor-pointer reveal-up" style={{ transitionDelay: '150ms' }}>
              <div className="aspect-[1/1] overflow-hidden mb-gutter border border-outline-variant/10">
                <img 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" 
                  src={sapphireImg} 
                  alt="Cornflower blue Ceylon sapphire pendant"
                  loading="lazy"
                />
              </div>
              <h3 className="font-headline-md text-headline-md mb-2">Azure Solitude</h3>
              <p className="font-label-sm text-label-sm text-secondary mb-4 uppercase">Ceylon Sapphire</p>
              <p className="font-body-md text-body-md text-on-surface-variant line-clamp-2">A 25-carat cornflower blue sapphire, reflecting the infinite depth of the Indian Ocean.</p>
            </div>
            
            {/* Gem 3 */}
            <div className="group cursor-pointer reveal-up" style={{ transitionDelay: '300ms' }}>
              <div className="aspect-[1/1] overflow-hidden mb-gutter border border-outline-variant/10">
                <img 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" 
                  src={yellowDiamondImg} 
                  alt="Canary yellow teardrop diamond earrings"
                  loading="lazy"
                />
              </div>
              <h3 className="font-headline-md text-headline-md mb-2">Solar Flare</h3>
              <p className="font-label-sm text-label-sm text-secondary mb-4 uppercase">Fancy Intense Yellow</p>
              <p className="font-body-md text-body-md text-on-surface-variant line-clamp-2">Radiant-cut diamonds that capture the ephemeral warmth of the setting sun.</p>
            </div>
          </div>
        </div>
      </section>

      {/* The Vault View */}
      <section className="relative h-[80vh] bg-primary flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <div 
            className="w-full h-full bg-cover bg-center opacity-40 scale-105"
            style={{ backgroundImage: `url(${atelierVaultImg})` }}
          ></div>
          <div className="absolute inset-0 bg-black/10"></div>
        </div>
        <div className="relative z-10 text-center max-w-2xl px-margin-mobile reveal-up">
          <h2 className="font-headline-lg text-headline-lg text-surface mb-gutter">The Private Atelier</h2>
          <p className="font-body-lg text-body-lg text-surface/80 mb-gutter italic font-light">
            "Jewelry is not just adornment; it is a fragment of time, a physical manifestation of heritage that transcends generations."
          </p>
          <button 
            onClick={handleRequestViewing}
            className="px-gutter py-4 bg-surface text-primary font-label-sm text-label-sm tracking-[0.2em] hover:opacity-90 transition-all duration-300 cursor-pointer border border-surface uppercase"
          >
            Schedule a Private Viewing
          </button>
        </div>
      </section>

      {/* Detailed Provenance / Craftsmanship */}
      <section className="py-section-gap px-margin-desktop max-w-container-max mx-auto">
        <div className="flex flex-col lg:flex-row gap-section-gap items-center">
          <div className="w-full lg:w-1/2 reveal-up">
            <div className="relative p-gutter border border-outline-variant/20 bg-surface-container-lowest shadow-sm">
              <img 
                className="w-full h-auto grayscale hover:grayscale-0 transition-all duration-1000" 
                src={workbenchImg} 
                alt="Jeweler workbench hand setting a micro-diamond"
                loading="lazy"
              />
              <div className="absolute -bottom-10 -right-10 hidden lg:block w-48 h-48 border border-outline bg-surface p-4 shadow-sm">
                <p className="font-label-sm text-label-sm text-primary leading-tight font-medium uppercase">
                  The Art of the <br />Hand-Carve. <br />Since 1924.
                </p>
              </div>
            </div>
          </div>
          <div className="w-full lg:w-1/2 mt-16 lg:mt-0 reveal-up" style={{ transitionDelay: '200ms' }}>
            <h2 className="font-headline-lg text-headline-lg mb-gutter">The Provenance of Perfection</h2>
            <div className="space-y-gutter">
              <div className="border-l-2 border-primary pl-gutter">
                <h4 className="font-label-sm text-label-sm text-secondary mb-2 uppercase tracking-widest">Ethical Sourcing</h4>
                <p className="font-body-md text-body-md text-on-surface-variant">Every stone is tracked from mine to finger, ensuring the highest standards of social and environmental responsibility.</p>
              </div>
              <div className="border-l-2 border-primary pl-gutter">
                <h4 className="font-label-sm text-label-sm text-secondary mb-2 uppercase tracking-widest">The Gold Standard</h4>
                <p className="font-body-md text-body-md text-on-surface-variant">We exclusively use recycled 18k gold and platinum, hand-alloyed in our Parisian workshop to achieve our signature pale champagne hue.</p>
              </div>
              <div className="border-l-2 border-primary pl-gutter">
                <h4 className="font-label-sm text-label-sm text-secondary mb-2 uppercase tracking-widest">Bespoke Archive</h4>
                <p className="font-body-md text-body-md text-on-surface-variant">Each High Jewelry creation is recorded in our permanent heritage register, a leather-bound archive spanning over a century.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default HighJewelryPage;
