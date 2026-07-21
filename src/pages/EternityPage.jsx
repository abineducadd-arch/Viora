import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { useToast } from '../context/ToastContext';
import PageLayout from '../components/PageLayout';

// Visual Assets
import heroImg from '../assets/eternity/hero.png';
import product1 from '../assets/eternity/product-1.png';
import product2 from '../assets/eternity/product-2.png';
import product3 from '../assets/eternity/product-3.png';
import foreverEditImg from '../assets/eternity/forever-edit.png';

const EternityPage = () => {
  const { showToast } = useToast();

  // State triggers
  const [selectedInquiryProduct, setSelectedInquiryProduct] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Inquiry Form State
  const [inquiryForm, setInquiryForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  // Reveal-on-scroll animations using Intersection Observer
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

  // Form submission handler
  const handleInquirySubmit = (e) => {
    e.preventDefault();
    if (!inquiryForm.name || !inquiryForm.email || !inquiryForm.message) {
      showToast('Please fill out all required fields.', 'error');
      return;
    }
    setIsSubmitting(true);

    // Simulate luxury delay
    setTimeout(() => {
      setIsSubmitting(false);
      showToast(`Inquiry for "${selectedInquiryProduct.title}" sent successfully! A private consultant will reach out within 24 hours.`, 'success');
      setSelectedInquiryProduct(null);
      setInquiryForm({ name: '', email: '', phone: '', message: '' });
    }, 1500);
  };

  const handleInquiryChange = (e) => {
    setInquiryForm(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <PageLayout>
      <Helmet>
        <title>ETERNITY | VIORA</title>
        <meta name="description" content="Discover Viora's Eternity collection — an infinite circle of light, meticulously crafted to endure for generations." />
      </Helmet>

      <main>
        {/* Hero Section */}
        <section className="hero-container relative h-[90vh] overflow-hidden flex items-center justify-center">
          <div className="absolute inset-0 z-0">
            <img 
              className="hero-zoom w-full h-full object-cover brightness-75" 
              src={heroImg} 
              alt="Eternity Collection Hero" 
            />
          </div>
          <div className="relative z-10 text-center text-white px-margin-mobile">
            <p className="font-label-sm text-label-sm uppercase tracking-[0.4em] mb-6 reveal-up">The Collection</p>
            <h1 className="font-display-xl text-display-xl mb-8 reveal-up">ETERNITY</h1>
            <p className="font-body-lg text-body-lg max-w-2xl mx-auto italic font-light reveal-up">An infinite circle of light, meticulously crafted to endure for generations.</p>
          </div>
          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
            <span className="material-symbols-outlined text-white">expand_more</span>
          </div>
        </section>

        {/* Foreword / Editorial Section */}
        <section className="py-section-gap px-margin-desktop max-w-container-max mx-auto text-center border-b border-outline-variant/10">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-headline-md text-headline-md mb-8 italic">The Geometry of Devotion</h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
              Our Eternity collection represents the pinnacle of Viora craftsmanship. Each diamond is hand-selected for its fire and brilliance, then set within a continuous band of precious metal. It is not merely a ring, but a sculptural manifestation of a promise without end.
            </p>
          </div>
        </section>

        {/* Product Grid */}
        <section className="py-section-gap px-margin-desktop max-w-container-max mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-gutter gap-y-24">
            
            {/* Product 1 */}
            <div className="product-card group cursor-pointer reveal-up">
              <div className="aspect-[4/5] bg-surface-container-low mb-6 overflow-hidden">
                <img 
                  className="product-img w-full h-full object-cover transition-all duration-700 group-hover:scale-105" 
                  src={product1} 
                  alt="Grand Radiance Band"
                />
              </div>
              <div className="text-center">
                <p className="font-label-sm text-label-sm text-on-surface-variant mb-2">PLATINUM • 4.50 CTW</p>
                <h3 className="font-headline-md text-headline-md mb-2">Grand Radiance Band</h3>
                <p className="font-body-md text-body-md italic text-on-surface-variant mb-4">Round Brilliant Cut Diamonds</p>
                <button 
                  onClick={() => setSelectedInquiryProduct({ title: 'Grand Radiance Band', specs: 'PLATINUM • 4.50 CTW' })}
                  className="inline-block border border-primary px-8 py-3 font-label-sm text-label-sm hover:bg-primary hover:text-white transition-all duration-500 uppercase tracking-widest"
                >
                  Inquire
                </button>
              </div>
            </div>

            {/* Product 2 */}
            <div className="product-card group cursor-pointer reveal-up" style={{ transitionDelay: '100ms' }}>
              <div className="aspect-[4/5] bg-surface-container-low mb-6 overflow-hidden">
                <img 
                  className="product-img w-full h-full object-cover transition-all duration-700 group-hover:scale-105" 
                  src={product2} 
                  alt="Heritage Emerald Band"
                />
              </div>
              <div className="text-center">
                <p className="font-label-sm text-label-sm text-on-surface-variant mb-2">18K YELLOW GOLD • 3.20 CTW</p>
                <h3 className="font-headline-md text-headline-md mb-2">Heritage Emerald Band</h3>
                <p className="font-body-md text-body-md italic text-on-surface-variant mb-4">Step-Cut Diamonds</p>
                <button 
                  onClick={() => setSelectedInquiryProduct({ title: 'Heritage Emerald Band', specs: '18K YELLOW GOLD • 3.20 CTW' })}
                  className="inline-block border border-primary px-8 py-3 font-label-sm text-label-sm hover:bg-primary hover:text-white transition-all duration-500 uppercase tracking-widest"
                >
                  Inquire
                </button>
              </div>
            </div>

            {/* Product 3 */}
            <div className="product-card group cursor-pointer reveal-up" style={{ transitionDelay: '200ms' }}>
              <div className="aspect-[4/5] bg-surface-container-low mb-6 overflow-hidden">
                <img 
                  className="product-img w-full h-full object-cover transition-all duration-700 group-hover:scale-105" 
                  src={product3} 
                  alt="Blush Aura Band"
                />
              </div>
              <div className="text-center">
                <p className="font-label-sm text-label-sm text-on-surface-variant mb-2">18K ROSE GOLD • 2.80 CTW</p>
                <h3 className="font-headline-md text-headline-md mb-2">Blush Aura Band</h3>
                <p className="font-body-md text-body-md italic text-on-surface-variant mb-4">Pavé Set Brilliant Stones</p>
                <button 
                  onClick={() => setSelectedInquiryProduct({ title: 'Blush Aura Band', specs: '18K ROSE GOLD • 2.80 CTW' })}
                  className="inline-block border border-primary px-8 py-3 font-label-sm text-label-sm hover:bg-primary hover:text-white transition-all duration-500 uppercase tracking-widest"
                >
                  Inquire
                </button>
              </div>
            </div>

          </div>
        </section>

        {/* "The Forever Edit" Feature */}
        <section className="bg-surface-container-low py-section-gap">
          <div className="px-margin-desktop max-w-container-max mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
            <div className="lg:col-span-7 reveal-up">
              <div className="relative group">
                <div 
                  className="w-full aspect-video bg-cover bg-center" 
                  style={{ backgroundImage: `url(${foreverEditImg})` }}
                  aria-label="Stacked diamond eternity bands"
                ></div>
                <div className="absolute -bottom-8 -right-8 bg-surface p-12 hidden lg:block shadow-sm">
                  <p className="font-label-sm text-label-sm text-primary mb-2 uppercase tracking-[0.2em]">Curation</p>
                  <h4 className="font-headline-md text-headline-md">Spring 2024</h4>
                </div>
              </div>
            </div>
            <div className="lg:col-span-5 lg:pl-16 mt-12 lg:mt-0 reveal-up" style={{ transitionDelay: '150ms' }}>
              <h2 className="font-display-xl text-headline-lg mb-8 italic">The Forever Edit</h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-10 leading-relaxed">
                Discover a curated selection of our most iconic silhouettes, reimagined for the spring season. From bold singular statements to delicate stackable bands, the Forever Edit explores the versatility of the eternity ring.
              </p>
              <button className="font-label-sm text-label-sm border-b border-primary pb-2 uppercase tracking-widest hover:opacity-50 transition-opacity">
                Explore the Edit
              </button>
            </div>
          </div>
        </section>

        {/* Vault View Teaser */}
        <section className="py-section-gap px-margin-desktop text-center bg-surface">
          <div className="max-w-2xl mx-auto reveal-up">
            <div className="material-symbols-outlined text-4xl mb-6 opacity-40">lock</div>
            <h2 className="font-headline-md text-headline-md mb-6 uppercase tracking-widest">The Archive</h2>
            <p className="font-body-md text-body-md text-on-surface-variant mb-8">Access our vault of one-of-a-kind heritage pieces, available exclusively for private consultation.</p>
            <Link to="/the-archive" className="font-label-sm text-label-sm italic border-b border-primary/20 pb-1 hover:border-primary transition-colors">
              View the High Jewelry Archive ›
            </Link>
          </div>
        </section>
      </main>

      {/* Interactive Inquiry Modal */}
      {selectedInquiryProduct && (
        <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 transition-opacity duration-300">
          <div className="bg-surface max-w-lg w-full p-8 md:p-10 border border-outline-variant/30 shadow-2xl relative animate-fade-in max-h-[90vh] overflow-y-auto">
            {/* Close Button */}
            <button 
              onClick={() => setSelectedInquiryProduct(null)}
              className="absolute top-4 right-4 text-on-surface-variant hover:text-primary transition-colors p-2"
              aria-label="Close modal"
            >
              <span className="material-symbols-outlined">close</span>
            </button>

            {/* Modal Heading */}
            <div className="text-center mb-8">
              <span className="material-symbols-outlined text-3xl text-gold mb-3">mail</span>
              <h3 className="font-headline-md text-headline-md italic mb-2">Private Consultation</h3>
              <p className="text-xs uppercase tracking-widest text-on-surface-variant mb-1">Inquire About</p>
              <p className="text-sm font-sans font-medium text-primary">{selectedInquiryProduct.title}</p>
              <p className="text-[10px] text-on-surface-variant uppercase tracking-wider mt-1">{selectedInquiryProduct.specs}</p>
            </div>

            {/* Inquiry Form */}
            <form onSubmit={handleInquirySubmit} className="flex flex-col gap-5">
              <div>
                <label htmlFor="inquiry-name" className="block text-[10px] uppercase tracking-widest text-on-surface-variant mb-2 font-semibold">
                  Full Name <span className="text-error">*</span>
                </label>
                <input 
                  type="text" 
                  id="inquiry-name"
                  name="name"
                  required
                  value={inquiryForm.name}
                  onChange={handleInquiryChange}
                  placeholder="e.g. Eleanor Vance"
                  className="w-full bg-surface-container-low border border-outline-variant/30 px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors"
                />
              </div>

              <div>
                <label htmlFor="inquiry-email" className="block text-[10px] uppercase tracking-widest text-on-surface-variant mb-2 font-semibold">
                  Email Address <span className="text-error">*</span>
                </label>
                <input 
                  type="email" 
                  id="inquiry-email"
                  name="email"
                  required
                  value={inquiryForm.email}
                  onChange={handleInquiryChange}
                  placeholder="e.g. eleanor@vance.com"
                  className="w-full bg-surface-container-low border border-outline-variant/30 px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors"
                />
              </div>

              <div>
                <label htmlFor="inquiry-phone" className="block text-[10px] uppercase tracking-widest text-on-surface-variant mb-2 font-semibold">
                  Phone Number
                </label>
                <input 
                  type="tel" 
                  id="inquiry-phone"
                  name="phone"
                  value={inquiryForm.phone}
                  onChange={handleInquiryChange}
                  placeholder="e.g. +1 (555) 019-2834"
                  className="w-full bg-surface-container-low border border-outline-variant/30 px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors"
                />
              </div>

              <div>
                <label htmlFor="inquiry-message" className="block text-[10px] uppercase tracking-widest text-on-surface-variant mb-2 font-semibold">
                  Message <span className="text-error">*</span>
                </label>
                <textarea 
                  id="inquiry-message"
                  name="message"
                  required
                  rows={4}
                  value={inquiryForm.message}
                  onChange={handleInquiryChange}
                  placeholder="Tell us about sizing preferences or bespoke customizations you are interested in..."
                  className="w-full bg-surface-container-low border border-outline-variant/30 px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors resize-none"
                ></textarea>
              </div>

              <button 
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-2 py-4 bg-primary text-white text-xs uppercase tracking-widest font-semibold hover:bg-gold transition-colors duration-300 disabled:bg-on-surface-variant flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <span className="animate-spin border-2 border-white/30 border-t-white rounded-full w-4 h-4"></span>
                    Sending Request...
                  </>
                ) : 'Submit Inquiry'}
              </button>
            </form>
          </div>
        </div>
      )}
    </PageLayout>
  );
};

export default EternityPage;
