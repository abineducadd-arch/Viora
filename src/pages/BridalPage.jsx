import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { useToast } from '../context/ToastContext';
import PageLayout from '../components/PageLayout';

// Visual Assets
import heroImg from '../assets/bridal/hero.png';
import bentoEngagementImg from '../assets/bridal/bento-engagement.png';
import bentoSetsImg from '../assets/bridal/bento-sets.png';
import bentoTechImg from '../assets/bridal/bento-tech.png';
import loupeImg from '../assets/bridal/loupe-inspector.png';

const BridalPage = () => {
  const { showToast } = useToast();

  // State Triggers
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingType, setBookingType] = useState('Atelier Consultation');

  // Form State
  const [bookingForm, setBookingForm] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    notes: ''
  });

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

  const triggerBooking = (type) => {
    setBookingType(type);
    setIsBookingOpen(true);
  };

  return (
    <PageLayout>
      <Helmet>
        <title>Bridal Collection | VIORA</title>
        <meta name="description" content="Discover Viora's Bridal Atelier collection — crafted with a white-glove sensibility to honor the enduring light of love." />
      </Helmet>

      <main>
        {/* Hero Section */}
        <section className="relative h-[90vh] flex items-center justify-center overflow-hidden bg-surface-container-lowest">
          <div className="grid grid-cols-1 lg:grid-cols-12 w-full h-full max-w-container-max mx-auto px-margin-desktop items-center gap-gutter">
            <div className="lg:col-span-5 flex flex-col justify-center space-y-8 z-10 reveal-up">
              <p className="font-label-sm text-label-sm uppercase tracking-[0.3em] text-on-surface-variant">La Nouvelle Alliance</p>
              <h2 className="font-display-xl text-display-xl leading-tight">
                The Bridal <br/><span className="italic font-light">Atelier</span>
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-md">
                Crafted with a white-glove sensibility, our bridal collection honors the enduring light of love through exceptional emerald-cut diamonds.
              </p>
              <div className="pt-4">
                <button 
                  onClick={() => triggerBooking('Atelier Consultation')}
                  className="px-12 py-5 border border-primary font-label-sm text-label-sm tracking-widest hover:bg-primary hover:text-on-primary transition-all duration-500 cursor-pointer"
                >
                  BOOK A CONSULTATION
                </button>
              </div>
            </div>
            
            <div className="lg:col-span-7 h-full flex items-center justify-center relative reveal-up" style={{ transitionDelay: '100ms' }}>
              {/* Emerald Cut Ring Hero Image */}
              <div className="w-full h-[70%] bg-surface-container rounded-none flex items-center justify-center overflow-hidden">
                <img 
                  alt="Emerald-cut engagement ring" 
                  className="w-full h-full object-contain scale-110 hover:scale-105 transition-transform duration-1000" 
                  src={heroImg} 
                />
              </div>
              {/* Decorative subtle element */}
              <div className="absolute top-1/4 -right-10 w-64 h-64 border border-outline-variant/20 rounded-full"></div>
            </div>
          </div>
        </section>

        {/* The Watched Hands Narrative */}
        <section className="py-section-gap bg-surface-bright border-y border-outline-variant/10">
          <div className="max-w-4xl mx-auto text-center px-margin-mobile reveal-up">
            <span className="font-label-sm text-label-sm text-secondary tracking-[0.2em] mb-6 block uppercase italic">Craftsmanship</span>
            <h3 className="font-headline-lg text-headline-lg mb-10">The Narrative of Watched Hands</h3>
            <div className="h-[1px] bg-gradient-to-r from-transparent via-outline-variant to-transparent mb-10"></div>
            <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
              At Viora, a diamond is never merely set; it is witnessed. Every bridal piece undergoes a meticulous journey through our Parisian atelier, where generations of expertise pass from master to apprentice. Our "watched hands" philosophy ensures that every facet is polished under the scrutiny of an artisan who values perfection over time.
            </p>
          </div>
        </section>

        {/* Bento Grid Categories */}
        <section className="py-section-gap px-margin-desktop max-w-container-max mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter h-auto md:h-[1200px]">
            
            {/* Engagement Rings */}
            <div className="md:col-span-8 group relative overflow-hidden bg-surface-container-low min-h-[400px] md:min-h-0 reveal-up">
              <div 
                className="absolute inset-0 transition-transform duration-700 group-hover:scale-105 bg-center bg-no-repeat bg-contain" 
                style={{ backgroundImage: `url(${bentoEngagementImg})` }}
                aria-label="Collection of engagement rings on grey velvet"
              ></div>
              <div className="absolute bottom-0 left-0 w-full p-12 bg-gradient-to-t from-background/60 to-transparent">
                <p className="font-label-sm text-label-sm text-on-surface tracking-widest mb-2">COLLECTION 01</p>
                <h4 className="font-headline-md text-headline-md mb-6">Engagement Rings</h4>
                <Link to="/wedding-bands" className="font-label-sm text-label-sm border-b border-primary pb-1 hover:opacity-70 transition-opacity">
                  EXPLORE THE ARCHIVE
                </Link>
              </div>
            </div>

            {/* Bridal Sets */}
            <div className="md:col-span-4 group relative overflow-hidden bg-surface-container-high min-h-[400px] md:min-h-0 reveal-up" style={{ transitionDelay: '100ms' }}>
              <div 
                className="absolute inset-0 transition-transform duration-700 group-hover:scale-105 bg-center bg-no-repeat bg-contain" 
                style={{ backgroundImage: `url(${bentoSetsImg})` }}
                aria-label="Bridal set showing engagement ring and wedding band on white silk"
              ></div>
              <div className="absolute bottom-0 left-0 w-full p-12 bg-gradient-to-t from-background/60 to-transparent">
                <p className="font-label-sm text-label-sm text-on-surface tracking-widest mb-2">COLLECTION 02</p>
                <h4 className="font-headline-md text-headline-md mb-6">Bridal Sets</h4>
                <Link to="/wedding-bands" className="font-label-sm text-label-sm border-b border-primary pb-1 hover:opacity-70 transition-opacity">
                  VIEW DUETS
                </Link>
              </div>
            </div>

            {/* The Signature Rotation */}
            <div className="md:col-span-12 group relative overflow-hidden bg-surface-container-lowest h-auto md:h-[500px] reveal-up" style={{ transitionDelay: '150ms' }}>
              <div className="grid grid-cols-1 md:grid-cols-2 h-full items-center">
                <div className="p-8 md:p-16 space-y-6">
                  <span className="font-label-sm text-label-sm text-secondary uppercase tracking-widest">Innovation</span>
                  <h4 className="font-headline-lg text-headline-lg">The Signature Rotation</h4>
                  <p className="font-body-md text-body-md text-on-surface-variant max-w-sm">
                    A revolutionary setting design that allows for maximum light refraction, celebrating the soul of the stone from every conceivable angle.
                  </p>
                  <button 
                    onClick={() => triggerBooking('Bespoke Tech Consultation')}
                    className="px-8 py-4 border border-primary font-label-sm text-label-sm tracking-widest uppercase hover:bg-primary hover:text-on-primary transition-colors cursor-pointer"
                  >
                    Discover the techne
                  </button>
                </div>
                <div className="h-full w-full bg-surface-container relative min-h-[300px] md:min-h-0">
                  <img 
                    className="w-full h-full object-cover" 
                    src={bentoTechImg}
                    alt="Technical close-up of signature rotation setting" 
                  />
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* White-Glove Service */}
        <section className="py-section-gap bg-surface">
          <div className="max-w-container-max mx-auto px-margin-desktop">
            <div className="flex flex-col md:flex-row gap-gutter items-center reveal-up">
              <div className="w-full md:w-1/2 aspect-square overflow-hidden">
                <img 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" 
                  src={loupeImg}
                  alt="Master jeweler with white gloves inspecting ring with loupe" 
                />
              </div>
              <div className="w-full md:w-1/2 md:pl-20 mt-12 md:mt-0 space-y-10">
                <h3 className="font-headline-lg text-headline-lg">
                  White-Glove <br/><span className="italic">Concierge</span>
                </h3>
                <p className="font-body-lg text-body-lg text-on-surface-variant">
                  The journey to the perfect ring is personal. Our concierge service offers private viewings, bespoke modifications, and a lifetime of care, ensuring your Viora piece remains as brilliant as the day it was received.
                </p>
                <div className="grid grid-cols-1 gap-8 pt-6">
                  
                  <div className="flex items-start gap-4">
                    <span className="material-symbols-outlined text-secondary">diamond</span>
                    <div>
                      <h5 className="font-label-sm text-label-sm uppercase font-bold mb-1">Ethical Sourcing</h5>
                      <p className="font-body-md text-body-md text-on-surface-variant">Conflict-free stones from verified historical mines.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <span className="material-symbols-outlined text-secondary">draw</span>
                    <div>
                      <h5 className="font-label-sm text-label-sm uppercase font-bold mb-1">Bespoke Design</h5>
                      <p className="font-body-md text-body-md text-on-surface-variant">One-on-one sketches with our creative director.</p>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Shared Sentiments */}
        <section className="py-section-gap bg-surface-container-low">
          <div className="max-w-container-max mx-auto px-margin-desktop text-center reveal-up">
            <p className="font-label-sm text-label-sm uppercase tracking-[0.4em] text-on-surface-variant mb-4">The Collective Voice</p>
            <h3 className="font-headline-lg text-headline-lg mb-20 italic">Shared sentiments.</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter items-stretch">
              
              {/* Testimonial 1 */}
              <div className="flex flex-col items-center justify-between space-y-6 px-4 py-6">
                <div className="flex text-secondary space-x-1">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1, 'wght' 300" }}>star</span>
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1, 'wght' 300" }}>star</span>
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1, 'wght' 300" }}>star</span>
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1, 'wght' 300" }}>star</span>
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1, 'wght' 300" }}>star</span>
                </div>
                <p className="font-body-lg italic text-on-surface-variant leading-relaxed">
                  "The Ethereal Eternity is the only ring I haven't taken off in three years. It is, simply, perfection."
                </p>
                <div>
                  <p className="font-label-sm text-label-sm uppercase font-bold">The Muse</p>
                  <p className="font-label-sm text-[10px] text-on-surface-variant tracking-widest">NEW YORK, NY</p>
                </div>
              </div>

              {/* Testimonial 2 */}
              <div className="flex flex-col items-center justify-between space-y-6 px-4 py-6 border-y md:border-y-0 md:border-x border-outline-variant/30">
                <div className="flex text-secondary space-x-1">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1, 'wght' 300" }}>star</span>
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1, 'wght' 300" }}>star</span>
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1, 'wght' 300" }}>star</span>
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1, 'wght' 300" }}>star</span>
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1, 'wght' 300" }}>star</span>
                </div>
                <p className="font-body-lg italic text-on-surface-variant leading-relaxed">
                  "The craftsmanship is exceptional. It feels like wearing a piece of history, yet it's entirely modern."
                </p>
                <div>
                  <p className="font-label-sm text-label-sm uppercase font-bold">The Curator</p>
                  <p className="font-label-sm text-[10px] text-on-surface-variant tracking-widest">CHICAGO, IL</p>
                </div>
              </div>

              {/* Testimonial 3 */}
              <div className="flex flex-col items-center justify-between space-y-6 px-4 py-6">
                <div className="flex text-secondary space-x-1">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1, 'wght' 300" }}>star</span>
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1, 'wght' 300" }}>star</span>
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1, 'wght' 300" }}>star</span>
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1, 'wght' 300" }}>star</span>
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1, 'wght' 300" }}>star</span>
                </div>
                <p className="font-body-lg italic text-on-surface-variant leading-relaxed">
                  "I went in for one band. I left with a stack of four. No regrets, only brilliance."
                </p>
                <div>
                  <p className="font-label-sm text-label-sm uppercase font-bold">The Creative</p>
                  <p className="font-label-sm text-[10px] text-on-surface-variant tracking-widest">LOS ANGELES, CA</p>
                </div>
              </div>

            </div>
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
              <h3 className="font-headline-md text-headline-md italic mb-2">{bookingType}</h3>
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

export default BridalPage;
