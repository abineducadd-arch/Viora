import React, { useState } from 'react';
import { useToast } from '../context/ToastContext';
import Image from '../components/Image';
import NewsletterBg from '../assets/backgrounds/newsletter-bg.webp';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | success | duplicate | error
  const { showToast } = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = email.trim().toLowerCase();
    if (!trimmed) return;

    const subscribers = JSON.parse(localStorage.getItem('viora_subscribers') || '[]');
    if (subscribers.includes(trimmed)) {
      setStatus('duplicate');
      return;
    }
    subscribers.push(trimmed);
    localStorage.setItem('viora_subscribers', JSON.stringify(subscribers));
    setStatus('success');
    setEmail('');
    showToast('You\'re on the list. Welcome to the Private List.', 'success');
  };

  return (
    <section className="relative min-h-[90vh] py-32 flex items-center justify-center text-ivory px-4 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image src={NewsletterBg} alt="Newsletter Background" className="w-full h-full" />
        <div className="absolute inset-0 bg-espresso/70"></div>
      </div>

      <div className="relative z-10 text-center max-w-4xl mx-auto w-full">
        <h4 className="uppercase tracking-[0.3em] text-[10px] md:text-xs font-semibold text-gold mb-6">
          The Private List
        </h4>
        <h2 className="text-4xl md:text-5xl lg:text-[4.5rem] font-serif font-light mb-12 leading-[1.1] max-w-3xl mx-auto">
          Receive first looks,<br className="hidden md:block"/> private invitations, and<br className="hidden md:block"/> the occasional love<br className="hidden md:block"/> note.
        </h2>

        {status === 'success' ? (
          <div className="mt-12 py-6 border border-ivory/20 max-w-md mx-auto bg-espresso/20">
            <p className="font-serif italic text-2xl text-ivory mb-2">You're on the list.</p>
            <p className="text-sm text-ivory/70">Expect something beautiful in your inbox soon.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-8">
            <input
              type="email"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setStatus('idle'); }}
              placeholder="your@email.com"
              className="bg-espresso/20 border border-ivory/30 text-ivory px-6 py-4 w-full sm:w-[320px] focus:outline-none focus:border-ivory placeholder:text-ivory/50 text-sm transition-colors"
              required
            />
            <button
              type="submit"
              className="bg-[#E6D7BD] text-espresso px-12 py-4 uppercase tracking-[0.2em] text-[10px] font-bold hover:bg-ivory transition-colors duration-500 w-full sm:w-auto shrink-0"
            >
              Subscribe
            </button>
          </form>
        )}

        {status === 'duplicate' && (
          <p className="text-gold text-xs mt-4 uppercase tracking-widest">You're already on the list.</p>
        )}

        <p className="text-[11px] md:text-xs font-sans tracking-wide text-ivory/60 mt-6">
          Receive 5% toward your first piece. Unsubscribe anytime.
        </p>
      </div>
    </section>
  );
};

export default Newsletter;
