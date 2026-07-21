import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { useToast } from '../context/ToastContext';
import PageLayout from '../components/PageLayout';

// Visual Assets
import heroImg from '../assets/archive/hero.png';
import legacyImg from '../assets/archive/legacy.png';
import emeraldImg from '../assets/archive/emerald.png';
import sapphireImg from '../assets/archive/sapphire.png';
import diamondBandImg from '../assets/archive/diamond_band.png';

const ArchivePage = () => {
  const { showToast } = useToast();
  
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const heroImageRef = useRef(null);
  const vaultRef = useRef(null);

  // Parallax Scroll Effect on Hero Image
  useEffect(() => {
    const handleScroll = () => {
      const scroll = window.pageYOffset;
      if (heroImageRef.current) {
        heroImageRef.current.style.transform = `translateY(${scroll * 0.15}px) scale(${1.02 + scroll * 0.0001})`;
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

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      showToast('Please fill out all fields.', 'error');
      return;
    }
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      showToast('Your application for vault access has been submitted for review.', 'success');
      setFormData({ name: '', email: '' });
    }, 1500);
  };

  const handleEnterVaultClick = () => {
    vaultRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleProvenanceClick = (title) => {
    showToast(`Provenance records for "${title}" have been requested from archives.`, 'info');
  };

  return (
    <PageLayout>
      <Helmet>
        <title>The Archive | VIORA</title>
        <meta name="description" content="A curated museum of one-of-a-kind heritage pieces, historical archives, and Viora's centenary jewelry masterworks." />
      </Helmet>

      {/* Hero Section */}
      <section className="relative h-[90vh] flex flex-col items-center justify-center overflow-hidden bg-surface">
        <div className="absolute inset-0 z-0">
          <div 
            ref={heroImageRef}
            className="w-full h-full bg-cover bg-center opacity-30 transform transition-transform duration-[1500ms]"
            style={{ backgroundImage: `url(${heroImg})` }}
          ></div>
        </div>
        <div className="relative z-10 text-center px-margin-mobile reveal-up">
          <span className="font-label-sm text-label-sm tracking-[0.4em] text-on-surface-variant mb-6 block">CURATED HERITAGE</span>
          <h1 className="font-display-xl text-display-xl md:text-display-xl text-primary mb-8">THE ARCHIVE</h1>
          <p className="max-w-2xl mx-auto font-body-lg text-body-lg text-on-surface-variant italic">
            A collection of singular artifacts, whispers of history, and the pinnacle of Viora's centenary craftsmanship.
          </p>
          <div className="mt-12">
            <button 
              onClick={handleEnterVaultClick}
              className="px-10 py-4 border border-primary text-label-sm font-label-sm tracking-widest hover:bg-primary hover:text-surface transition-all duration-500 ease-in-out uppercase cursor-pointer"
            >
              Enter the Vault
            </button>
          </div>
        </div>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-40">
          <span className="material-symbols-outlined">keyboard_double_arrow_down</span>
        </div>
      </section>

      {/* Storytelling Section */}
      <section className="py-section-gap px-margin-desktop max-w-container-max mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
        <div className="lg:col-span-5 reveal-up">
          <span className="font-label-sm text-label-sm text-secondary tracking-widest mb-4 block uppercase">Our Legacy</span>
          <h2 className="font-headline-lg text-headline-lg mb-8">Centuries of <br /><span className="italic">Silent Craft</span></h2>
          <div className="space-y-6 font-body-lg text-body-lg text-on-surface-variant">
            <p>Founded in 1892, Viora has served as the private jeweler to those who understand that true luxury does not shout; it resonates through time.</p>
            <p>The Archive is not merely a storage of past creations, but a living museum where each piece tells a story of a forgotten era, a royal commission, or a revolutionary breakthrough in gemstone setting.</p>
          </div>
          <div className="mt-10">
            <button 
              onClick={() => showToast('Viora Historical Chronicle loaded.', 'info')}
              className="text-label-sm font-label-sm tracking-widest border-b border-primary pb-1 hover:opacity-60 transition-opacity cursor-pointer uppercase"
            >
              Read the Full Chronicle
            </button>
          </div>
        </div>
        <div className="lg:col-span-6 lg:col-start-7 relative mt-12 lg:mt-0 reveal-up" style={{ transitionDelay: '200ms' }}>
          <div className="aspect-[4/5] bg-surface-container overflow-hidden">
            <img 
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-[2000ms]" 
              src={legacyImg} 
              alt="Artisan sketches, lens loupe, and antique gold tools"
              loading="lazy"
            />
          </div>
          <div className="absolute -bottom-8 -left-8 bg-surface p-8 border border-outline-variant/30 hidden lg:block max-w-xs shadow-sm">
            <p className="font-body-md text-body-md italic text-on-surface-variant">"In every piece from the Archive, there is a pulse of the past, waiting to be rediscovered."</p>
            <p className="font-label-sm text-label-sm mt-4 tracking-widest">— ALBERT D'OR, 1924</p>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section ref={vaultRef} className="bg-surface-container-low py-section-gap scroll-mt-20">
        <div className="max-w-container-max mx-auto px-margin-desktop">
          <div className="text-center mb-24 reveal-up">
            <h2 className="font-headline-lg text-headline-lg mb-4">Icons of the Archive</h2>
            <p className="font-label-sm text-label-sm tracking-widest text-on-surface-variant uppercase">A Curated Selection of One-of-a-Kind Heritage Pieces</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-y-24 gap-x-12">
            {/* Item 1 */}
            <div className="group reveal-up">
              <div className="aspect-[1/1] mb-8 overflow-hidden bg-white/50 border border-outline-variant/20">
                <img 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1500ms]" 
                  src={emeraldImg} 
                  alt="Art Deco Muzo Emerald Ring"
                  loading="lazy"
                />
              </div>
              <div className="text-center px-4">
                <p className="font-label-sm text-label-sm text-on-surface-variant mb-2 tracking-widest uppercase">Circa 1925</p>
                <h3 className="font-headline-md text-headline-md mb-4">The Gotham Emerald</h3>
                <p className="font-body-md text-body-md text-on-surface-variant mb-6">An architectural masterpiece of the Art Deco era, featuring a 12-carat Muzo emerald set in hand-engraved platinum.</p>
                <button 
                  onClick={() => handleProvenanceClick('The Gotham Emerald')}
                  className="text-label-sm font-label-sm tracking-widest border-b border-primary hover:opacity-60 transition-opacity cursor-pointer uppercase pb-1"
                >
                  View Provenance
                </button>
              </div>
            </div>

            {/* Item 2 */}
            <div className="group reveal-up" style={{ transitionDelay: '150ms' }}>
              <div className="aspect-[1/1] mb-8 overflow-hidden bg-white/50 border border-outline-variant/20">
                <img 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1500ms]" 
                  src={sapphireImg} 
                  alt="Ceylon Sapphire filigree ring"
                  loading="lazy"
                />
              </div>
              <div className="text-center px-4">
                <p className="font-label-sm text-label-sm text-on-surface-variant mb-2 tracking-widest uppercase">Circa 1948</p>
                <h3 className="font-headline-md text-headline-md mb-4">The Azure Heritage</h3>
                <p className="font-body-md text-body-md text-on-surface-variant mb-6">A royal blue Ceylon sapphire of unparalleled clarity, cradled in a handcrafted lace-filigree mounting.</p>
                <button 
                  onClick={() => handleProvenanceClick('The Azure Heritage')}
                  className="text-label-sm font-label-sm tracking-widest border-b border-primary hover:opacity-60 transition-opacity cursor-pointer uppercase pb-1"
                >
                  View Provenance
                </button>
              </div>
            </div>

            {/* Item 3 */}
            <div className="group reveal-up" style={{ transitionDelay: '300ms' }}>
              <div className="aspect-[1/1] mb-8 overflow-hidden bg-white/50 border border-outline-variant/20">
                <img 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1500ms]" 
                  src={diamondBandImg} 
                  alt="Platinum diamond eternity band"
                  loading="lazy"
                />
              </div>
              <div className="text-center px-4">
                <p className="font-label-sm text-label-sm text-on-surface-variant mb-2 tracking-widest uppercase">Bespoke 2024</p>
                <h3 className="font-headline-md text-headline-md mb-4">Eternity Opus I</h3>
                <p className="font-body-md text-body-md text-on-surface-variant mb-6">A continuous circle of 20 hand-selected flawless diamonds, each 1.5 carats, set in invisible-prong white gold.</p>
                <button 
                  onClick={() => handleProvenanceClick('Eternity Opus I')}
                  className="text-label-sm font-label-sm tracking-widest border-b border-primary hover:opacity-60 transition-opacity cursor-pointer uppercase pb-1"
                >
                  View Provenance
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gated Access Section */}
      <section className="relative py-section-gap overflow-hidden bg-surface">
        <div className="max-w-3xl mx-auto px-margin-mobile relative z-10 text-center">
          <div className="p-8 md:p-16 border border-outline-variant/40 bg-surface/50 backdrop-blur-xl reveal-up shadow-sm">
            <span className="material-symbols-outlined text-4xl mb-6 text-secondary">lock_open</span>
            <h2 className="font-headline-lg text-headline-lg mb-6">Access the Private Archive</h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-12">
              Certain pieces within our archive are reserved for our most distinguished collectors. Apply for private access to view our acquisition-ready heritage inventory.
            </p>
            
            {submitted ? (
              <div className="p-8 bg-surface-container-low border border-outline-variant/30 text-primary font-body-md">
                <span className="material-symbols-outlined text-gold text-3xl mb-2 block">mark_email_read</span>
                Thank you for applying. An estate concierge will contact you within 48 hours.
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-12">
                <div className="relative text-left">
                  <input 
                    type="text" 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-transparent border-0 border-b border-outline-variant py-3 px-0 focus:ring-0 focus:border-primary peer transition-colors font-body-md focus:outline-none"
                    placeholder=" "
                  />
                  <label className="absolute left-0 top-3 text-on-surface-variant font-label-sm text-label-sm uppercase tracking-widest transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-body-md peer-focus:-top-4 peer-focus:text-label-sm peer-focus:text-primary cursor-text">
                    Full Name
                  </label>
                </div>
                <div className="relative text-left">
                  <input 
                    type="email" 
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-transparent border-0 border-b border-outline-variant py-3 px-0 focus:ring-0 focus:border-primary peer transition-colors font-body-md focus:outline-none"
                    placeholder=" "
                  />
                  <label className="absolute left-0 top-3 text-on-surface-variant font-label-sm text-label-sm uppercase tracking-widest transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-body-md peer-focus:-top-4 peer-focus:text-label-sm peer-focus:text-primary cursor-text">
                    Email Address
                  </label>
                </div>
                <div className="pt-6">
                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-5 bg-primary text-surface font-label-sm text-label-sm tracking-[0.3em] uppercase hover:bg-secondary transition-colors duration-500 cursor-pointer flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="animate-spin border-2 border-surface/30 border-t-surface rounded-full w-4 h-4"></span>
                        Applying...
                      </>
                    ) : 'Request Access'}
                  </button>
                </div>
              </form>
            )}
            <p className="mt-8 font-label-sm text-[10px] text-on-surface-variant uppercase tracking-widest">Inquiry does not guarantee access. All applications are reviewed individually.</p>
          </div>
        </div>
      </section>

      {/* Atmospheric Quote Section */}
      <section className="py-section-gap bg-surface-container-low flex items-center justify-center text-center px-margin-mobile reveal-up border-t border-outline-variant/10">
        <div className="max-w-4xl">
          <h2 className="font-headline-lg text-headline-lg italic leading-relaxed text-on-surface">
            "We do not own these pieces; we are merely their guardians until the next chapter of history begins."
          </h2>
        </div>
      </section>
    </PageLayout>
  );
};

export default ArchivePage;
