import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { useToast } from '../context/ToastContext';
import PageLayout from '../components/PageLayout';

// Visual Assets
import bespokeHero from '../assets/hero/bespoke-hero.webp';
import foundationImg from '../assets/bespoke/foundation.png';
import etherealImg from '../assets/bespoke/ethereal.png';
import noirImg from '../assets/bespoke/noir.png';
import atelierImg from '../assets/bespoke/atelier.png';

const BespokePage = () => {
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
      showToast(`Bespoke Consultation request sent successfully for ${bookingForm.date} at ${bookingForm.time}! An atelier representative will contact you shortly.`, 'success');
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
        <title>VIORA | Bespoke High Jewelry Experience</title>
        <meta name="description" content="Embark on a bespoke high jewelry journey with Viora — where your story meets our master craftsmanship." />
      </Helmet>

      <main>
        {/* Hero Section */}
        <section className="relative h-[85vh] flex flex-col items-center justify-center text-center px-margin-desktop overflow-hidden bg-cover bg-center" style={{ backgroundImage: `url(${bespokeHero})` }}>
          <div className="absolute inset-0 bg-[#fbf9f8]/90 z-0"></div>
          <div className="z-10 max-w-4xl space-y-unit reveal-up">
            <span className="font-label-sm text-label-sm tracking-[0.3em] uppercase text-on-surface-variant">Private Atelier</span>
            <h2 className="font-display-xl text-display-xl leading-none">The Art of the Bespoke</h2>
            <p className="font-body-lg text-body-lg mt-6 max-w-2xl mx-auto italic text-on-surface-variant">An editorial guide to building your perfect jewelry stack, crafted by our master artisans to tell your unique narrative.</p>
            <div className="mt-12 w-[1px] h-[100px] bg-primary mx-auto"></div>
          </div>
        </section>

        {/* Building the Perfect Stack: Editorial Grid */}
        <section className="py-section-gap px-margin-desktop max-w-container-max mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-center reveal-up">
            <div className="md:col-span-5 space-y-gutter pr-0 md:pr-12 mb-12 md:mb-0">
              <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary">Chapter I</span>
              <h3 className="font-headline-lg text-headline-lg">Building the Foundation</h3>
              <p className="font-body-lg text-body-lg text-on-surface-variant">A stack is a living archive. Begin with a primary anchor—a substantial band or a signature signet—that serves as the structural core of your curation.</p>
              <div className="pt-8">
                <button 
                  onClick={() => setIsBookingOpen(true)}
                  className="font-label-sm text-label-sm uppercase px-12 py-5 border border-primary hover:bg-primary hover:text-white transition-all duration-500 cursor-pointer"
                >
                  Explore Gold Weights
                </button>
              </div>
            </div>
            <div className="md:col-span-7 relative group">
              <img 
                className="w-full aspect-[4/5] object-cover filter grayscale-[20%] group-hover:grayscale-0 transition-all duration-1000" 
                src={foundationImg}
                alt="Minimalist gold stacks showing gold weights" 
              />
            </div>
          </div>
        </section>

        {/* The Bespoke Process: Creation Narrative */}
        <section className="bg-primary text-white py-section-gap">
          <div className="max-w-container-max mx-auto px-margin-desktop reveal-up">
            <div className="text-center mb-section-gap">
              <h2 className="font-headline-lg text-headline-lg mb-6">The Creation Narrative</h2>
              <p className="font-body-md text-body-md text-on-primary-container max-w-xl mx-auto opacity-80">
                From the initial sketch to the final polish, every step is a collaboration between you and our lead gemologist.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
              
              {/* Step 1 */}
              <div className="space-y-gutter border-t border-outline-variant/20 pt-8">
                <span className="font-label-sm text-label-sm text-secondary-fixed">01. THE GEMSTONE BAR</span>
                <h4 className="font-headline-md text-headline-md">Sourcing the Soul</h4>
                <p className="font-label-sm text-label-sm text-on-primary-container leading-relaxed opacity-85">
                  Access our private vault of conflict-free diamonds and rare colored gems, each hand-selected for its unique character and fire.
                </p>
              </div>

              {/* Step 2 */}
              <div className="space-y-gutter border-t border-outline-variant/20 pt-8">
                <span className="font-label-sm text-label-sm text-secondary-fixed">02. METAL ARCHITECTURE</span>
                <h4 className="font-headline-md text-headline-md">Sculptural Settings</h4>
                <p className="font-label-sm text-label-sm text-on-primary-container leading-relaxed opacity-85">
                  Choose from 18k Fairmined Gold or high-polish Platinum. Our artisans sculpt the setting to harmonize perfectly with your stone's dimensions.
                </p>
              </div>

              {/* Step 3 */}
              <div className="space-y-gutter border-t border-outline-variant/20 pt-8">
                <span className="font-label-sm text-label-sm text-secondary-fixed">03. HAND-ENGRAVING</span>
                <h4 className="font-headline-md text-headline-md">Personal Sigils</h4>
                <p className="font-label-sm text-label-sm text-on-primary-container leading-relaxed opacity-85">
                  Immortalize a date, a set of coordinates, or a secret message in microscopic, hand-etched calligraphy inside the band.
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* Visual Showcase */}
        <section className="py-section-gap">
          <div className="grid grid-cols-1 md:grid-cols-2">
            
            <div className="relative aspect-square reveal-up">
              <img 
                className="w-full h-full object-cover" 
                src={etherealImg} 
                alt="The Ethereal Stack"
              />
              <div className="absolute inset-0 flex items-end p-margin-desktop bg-gradient-to-t from-black/60 to-transparent">
                <div className="text-white">
                  <span className="font-label-sm text-label-sm mb-2 block">Curation No. 12</span>
                  <h3 className="font-headline-md text-headline-md italic font-serif">The Ethereal Stack</h3>
                </div>
              </div>
            </div>

            <div className="relative aspect-square reveal-up" style={{ transitionDelay: '100ms' }}>
              <img 
                className="w-full h-full object-cover" 
                src={noirImg} 
                alt="The Noir Ensemble"
              />
              <div className="absolute inset-0 flex items-end p-margin-desktop bg-gradient-to-t from-black/60 to-transparent">
                <div className="text-white">
                  <span className="font-label-sm text-label-sm mb-2 block">Curation No. 08</span>
                  <h3 className="font-headline-md text-headline-md italic font-serif">The Noir Ensemble</h3>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* Call to Action: NYC Studio */}
        <section className="bg-surface-container-low py-section-gap px-margin-desktop">
          <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-gutter reveal-up">
            <div className="flex-1 space-y-gutter pr-0 md:pr-12 mb-12 md:mb-0">
              <h2 className="font-headline-lg text-headline-lg leading-tight">Begin Your Bespoke Journey in New York</h2>
              <p className="font-body-lg text-body-lg italic text-on-surface-variant">
                We invite you to our Upper East Side atelier for a private consultation. Touch the stones, sketch with our designers, and witness the craft firsthand.
              </p>
              <div className="flex flex-col sm:flex-row gap-gutter pt-8">
                <button 
                  onClick={() => setIsBookingOpen(true)}
                  className="bg-primary text-white font-label-sm text-label-sm px-10 py-5 uppercase hover:opacity-90 transition-opacity cursor-pointer text-center"
                >
                  Request Appointment
                </button>
                <Link 
                  to="/wedding-bands" 
                  className="font-label-sm text-label-sm uppercase flex items-center justify-center py-5 border-b border-primary hover:opacity-70 transition-all text-center"
                >
                  View Our Process
                </Link>
              </div>
            </div>
            
            <div className="w-full md:w-1/3 aspect-[3/4] relative overflow-hidden">
              <img 
                className="w-full h-full object-cover grayscale" 
                src={atelierImg}
                alt="High-end jewelry atelier showroom inside Upper East Side New York" 
              />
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
              <h3 className="font-headline-md text-headline-md italic mb-2">Bespoke Atelier Booking</h3>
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

export default BespokePage;
