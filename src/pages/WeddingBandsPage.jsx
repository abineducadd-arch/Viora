import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { useToast } from '../context/ToastContext';
import PageLayout from '../components/PageLayout';

// Visual Assets
import heroImg from '../assets/wedding-bands/hero.png';
import editorialImg from '../assets/wedding-bands/editorial-refined.png';
import stack1 from '../assets/wedding-bands/stack-eternity-duo.png';
import stack2 from '../assets/wedding-bands/stack-heritage-pair.png';
import stack3 from '../assets/wedding-bands/stack-mixed-metal.png';

const WeddingBandsPage = () => {
  const { showToast } = useToast();

  // State Triggers
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form State
  const [bookingForm, setBookingForm] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    notes: ''
  });

  const heroImageRef = useRef(null);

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

  // Appointment Submission
  const handleBookingSubmit = (e) => {
    e.preventDefault();
    if (!bookingForm.name || !bookingForm.email || !bookingForm.date || !bookingForm.time) {
      showToast('Please fill out all required fields.', 'error');
      return;
    }
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      showToast(`Appointment booked successfully for ${bookingForm.date} at ${bookingForm.time}! A validation email has been sent.`, 'success');
      setIsBookingOpen(false);
      setBookingForm({ name: '', email: '', phone: '', date: '', time: '', notes: '' });
    }, 1500);
  };

  const handleBookingChange = (e) => {
    setBookingForm(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <PageLayout>
      <Helmet>
        <title>Wedding Bands | VIORA</title>
        <meta name="description" content="Discover Viora's Wedding Bands collection — a celebration of devotion captured in the finest metals." />
      </Helmet>

      <main>
        {/* Hero Section: Vows Made Eternal */}
        <section className="relative h-[90vh] flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0 scale-105 transition-transform duration-[3000ms] hover:scale-100">
            <img 
              ref={heroImageRef}
              alt="Couples hands holding showing wedding bands" 
              className="w-full h-full object-cover" 
              src={heroImg} 
            />
            <div className="absolute inset-0 bg-black/10"></div>
          </div>
          <div className="relative z-10 px-margin-desktop max-w-container-max mx-auto w-full">
            <div className="max-w-2xl reveal-up">
              <p className="font-label-sm text-label-sm tracking-[0.3em] text-white/90 mb-6">THE CEREMONY COLLECTION</p>
              <h2 className="font-display-xl text-display-xl text-white mb-8">Vows Made Eternal</h2>
              <p className="font-body-lg text-body-lg text-white/80 mb-10 leading-relaxed max-w-lg">
                A celebration of devotion captured in the finest metals. Each band is hand-finished in our atelier to honor the gravity of your commitment.
              </p>
              <div className="flex gap-gutter">
                <button 
                  onClick={() => {
                    document.getElementById('curated-stacks')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-12 py-5 border border-white text-white font-label-sm text-label-sm tracking-widest hover:bg-white hover:text-primary transition-all duration-500 cursor-pointer"
                >
                  EXPLORE THE COLLECTION
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Editorial Feature: Intimacy & Craft */}
        <section className="py-section-gap px-margin-desktop max-w-container-max mx-auto">
          <div className="grid grid-cols-12 gap-gutter items-center reveal-up">
            <div className="col-span-12 md:col-span-5 md:pr-12">
              <h3 className="font-headline-lg text-headline-lg mb-8 italic">The Refined Band</h3>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-12">
                Our signature 'Refined' series explores the balance between strength and delicacy. Designed to be worn as a singular statement or part of a lifelong stack, these bands are defined by their ergonomic comfort and mirror-polish finish.
              </p>
              <ul className="space-y-6">
                <li className="flex items-center gap-4">
                  <span className="w-8 h-[1px] bg-secondary"></span>
                  <span className="font-label-sm text-label-sm">HAND-FORGED PLATINUM</span>
                </li>
                <li className="flex items-center gap-4">
                  <span className="w-8 h-[1px] bg-secondary"></span>
                  <span className="font-label-sm text-label-sm">18K RECYCLED YELLOW GOLD</span>
                </li>
                <li className="flex items-center gap-4">
                  <span className="w-8 h-[1px] bg-secondary"></span>
                  <span className="font-label-sm text-label-sm">ROSE GOLD HONEY TONES</span>
                </li>
              </ul>
              <div className="mt-16">
                <Link to="/bespoke" className="font-label-sm text-label-sm border-b border-primary pb-2 hover:text-secondary hover:border-secondary transition-all">
                  VIEW METAL OPTIONS
                </Link>
              </div>
            </div>
            
            <div className="col-span-12 md:col-span-7 mt-12 md:mt-0">
              <div className="relative group">
                <div className="aspect-[4/5] bg-surface-container overflow-hidden">
                  <img 
                    className="w-full h-full object-cover grayscale-[20%] group-hover:scale-105 transition-transform duration-700" 
                    src={editorialImg}
                    alt="Minimalist gold and platinum bands on cream silk"
                  />
                </div>
                <div className="absolute -bottom-10 -left-10 w-48 h-48 border border-outline-variant/30 -z-10 hidden md:block"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Curated Stacks Bento Grid */}
        <section id="curated-stacks" className="bg-surface-container-low py-section-gap">
          <div className="px-margin-desktop max-w-container-max mx-auto reveal-up">
            <div className="text-center mb-24">
              <h2 className="font-headline-lg text-headline-lg mb-4">Curated Stacks</h2>
              <p className="font-label-sm text-label-sm tracking-widest text-secondary">A HARMONY OF FORMS</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-unit items-start">
              
              {/* Card 1 */}
              <div className="bg-surface p-unit border border-outline-variant/10 group cursor-pointer">
                <div className="aspect-square bg-surface-variant overflow-hidden mb-8">
                  <img 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1000ms]" 
                    src={stack1}
                    alt="The Eternity Duo Wedding Bands Stack"
                  />
                </div>
                <div className="px-6 pb-6 text-center">
                  <h4 className="font-headline-md text-headline-md mb-2">The Eternity Duo</h4>
                  <p className="font-label-sm text-label-sm text-on-surface-variant">WHITE GOLD & DIAMONDS</p>
                  <p className="mt-4 font-body-md text-body-md text-secondary">FROM $4,200</p>
                </div>
              </div>

              {/* Card 2 (Large Middle) */}
              <div className="bg-surface p-unit border border-outline-variant/10 group cursor-pointer md:-translate-y-12 z-10 shadow-sm md:shadow-none">
                <div className="aspect-[3/4] bg-surface-variant overflow-hidden mb-8">
                  <img 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1000ms]" 
                    src={stack2}
                    alt="The Heritage Pair Classic Gold Wedding Bands"
                  />
                </div>
                <div className="px-6 pb-6 text-center">
                  <h4 className="font-headline-md text-headline-md mb-2">The Heritage Pair</h4>
                  <p className="font-label-sm text-label-sm text-on-surface-variant">CLASSIC YELLOW GOLD</p>
                  <p className="mt-4 font-body-md text-body-md text-secondary">FROM $3,800</p>
                </div>
              </div>

              {/* Card 3 */}
              <div className="bg-surface p-unit border border-outline-variant/10 group cursor-pointer">
                <div className="aspect-square bg-surface-variant overflow-hidden mb-8">
                  <img 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1000ms]" 
                    src={stack3}
                    alt="The Mixed Metal Rose Gold and Platinum Wedding Bands"
                  />
                </div>
                <div className="px-6 pb-6 text-center">
                  <h4 className="font-headline-md text-headline-md mb-2">The Mixed Metal</h4>
                  <p className="font-label-sm text-label-sm text-on-surface-variant">PLATINUM & ROSE GOLD</p>
                  <p className="mt-4 font-body-md text-body-md text-secondary">FROM $5,100</p>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Bespoke Service Callout */}
        <section className="py-section-gap relative overflow-hidden">
          <div className="absolute inset-0 bg-tertiary-container z-0 opacity-5"></div>
          <div className="relative z-10 px-margin-desktop max-w-container-max mx-auto text-center border-y border-outline-variant/20 py-24 reveal-up">
            <span className="font-label-sm text-label-sm text-secondary tracking-[0.4em] block mb-8">PRIVATE ATELIER</span>
            <h2 className="font-display-xl text-display-xl mb-12 max-w-4xl mx-auto">Design Your Own Legacy</h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto mb-16 italic">
              "For those who seek a singular expression of love, our Master Jewelers offer a bespoke service to create one-of-a-kind wedding bands that tell your unique story."
            </p>
            <button 
              onClick={() => setIsBookingOpen(true)}
              className="px-16 py-6 border border-primary text-primary font-label-sm text-label-sm tracking-widest hover:bg-primary hover:text-white transition-all duration-500 cursor-pointer"
            >
              BOOK A CONSULTATION
            </button>
          </div>
        </section>
      </main>

      {/* Interactive Consultation Modal */}
      {isBookingOpen && (
        <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 transition-opacity duration-300">
          <div className="bg-surface max-w-lg w-full p-8 md:p-10 border border-outline-variant/30 shadow-2xl relative animate-fade-in max-h-[90vh] overflow-y-auto">
            {/* Close Button */}
            <button 
              onClick={() => setIsBookingOpen(false)}
              className="absolute top-4 right-4 text-on-surface-variant hover:text-primary transition-colors p-2"
              aria-label="Close modal"
            >
              <span className="material-symbols-outlined">close</span>
            </button>

            {/* Modal Heading */}
            <div className="text-center mb-8">
              <span className="material-symbols-outlined text-3xl text-gold mb-3">calendar_month</span>
              <h3 className="font-headline-md text-3xl italic mb-2">Atelier Consultation</h3>
              <p className="text-xs uppercase tracking-widest text-on-surface-variant max-w-xs mx-auto leading-relaxed">
                Book a private viewing or custom design session at Viora
              </p>
            </div>

            {/* Booking Form */}
            <form onSubmit={handleBookingSubmit} className="flex flex-col gap-5">
              <div>
                <label htmlFor="booking-name" className="block text-[10px] uppercase tracking-widest text-on-surface-variant mb-2 font-semibold">
                  Full Name <span className="text-error">*</span>
                </label>
                <input 
                  type="text" 
                  id="booking-name"
                  name="name"
                  required
                  value={bookingForm.name}
                  onChange={handleBookingChange}
                  placeholder="e.g. Eleanor Vance"
                  className="w-full bg-surface-container-low border border-outline-variant/30 px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors"
                />
              </div>

              <div>
                <label htmlFor="booking-email" className="block text-[10px] uppercase tracking-widest text-on-surface-variant mb-2 font-semibold">
                  Email Address <span className="text-error">*</span>
                </label>
                <input 
                  type="email" 
                  id="booking-email"
                  name="email"
                  required
                  value={bookingForm.email}
                  onChange={handleBookingChange}
                  placeholder="e.g. eleanor@vance.com"
                  className="w-full bg-surface-container-low border border-outline-variant/30 px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="booking-date" className="block text-[10px] uppercase tracking-widest text-on-surface-variant mb-2 font-semibold">
                    Date <span className="text-error">*</span>
                  </label>
                  <input 
                    type="date" 
                    id="booking-date"
                    name="date"
                    required
                    value={bookingForm.date}
                    onChange={handleBookingChange}
                    className="w-full bg-surface-container-low border border-outline-variant/30 px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="booking-time" className="block text-[10px] uppercase tracking-widest text-on-surface-variant mb-2 font-semibold">
                    Time <span className="text-error">*</span>
                  </label>
                  <input 
                    type="time" 
                    id="booking-time"
                    name="time"
                    required
                    value={bookingForm.time}
                    onChange={handleBookingChange}
                    className="w-full bg-surface-container-low border border-outline-variant/30 px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="booking-notes" className="block text-[10px] uppercase tracking-widest text-on-surface-variant mb-2 font-semibold">
                  Custom Request or Notes
                </label>
                <textarea 
                  id="booking-notes"
                  name="notes"
                  rows={3}
                  value={bookingForm.notes}
                  onChange={handleBookingChange}
                  placeholder="Share details about design ideas or metal preferences..."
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
                    Scheduling...
                  </>
                ) : 'Book Consultation'}
              </button>
            </form>
          </div>
        </div>
      )}
    </PageLayout>
  );
};

export default WeddingBandsPage;
