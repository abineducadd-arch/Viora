import React from 'react';

const Newsletter = () => {
  return (
    <section className="relative min-h-[90vh] pt-48 pb-24 flex items-center justify-center text-ivory px-4 overflow-hidden">
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1594912952488-87d402de3443?q=80&w=2000&auto=format&fit=crop')" }}
      >
        <div className="absolute inset-0 bg-espresso/60 backdrop-blur-sm"></div>
      </div>

      <div className="relative z-10 text-center max-w-2xl mx-auto w-full">
        <h4 className="uppercase tracking-widest text-xs font-semibold text-gold mb-4">The Private List</h4>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-light mb-8 leading-tight">
          Receive first looks, private invitations, and the occasional love note.
        </h2>
        
        <form className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-12">
          <input 
            type="email" 
            placeholder="your@email.com" 
            className="bg-transparent border border-ivory/50 text-ivory px-6 py-4 w-full sm:w-2/3 focus:outline-none focus:border-gold placeholder:text-ivory/50"
            required
          />
          <button 
            type="submit"
            className="bg-gold text-espresso px-8 py-4 uppercase tracking-widest text-xs font-semibold hover:bg-ivory transition-colors duration-500 w-full sm:w-auto shrink-0"
          >
            Subscribe
          </button>
        </form>
        <p className="text-[10px] uppercase tracking-widest text-ivory/50 mt-6">
          Receive 5% toward your first piece. Unsubscribe anytime.
        </p>
      </div>
    </section>
  );
};

export default Newsletter;
