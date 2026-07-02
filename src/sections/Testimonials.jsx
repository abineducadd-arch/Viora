import React from 'react';
import { ArrowRight } from 'lucide-react';

const Testimonials = () => {
  return (
    <section className="py-24 md:py-32 bg-ivory text-espresso px-4 border-t border-espresso/10">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 md:mb-24">
          <h4 className="uppercase tracking-widest text-xs font-semibold text-gold mb-4">The Collective Voice</h4>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-light">Shared Sentiments.</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {[
            {
              quote: "The Ethereal Eternity is the only ring I haven't taken off in three years. It is, simply, perfection.",
              author: "The Muse",
              location: "NEW YORK, NY"
            },
            {
              quote: "The craftsmanship is exceptional. It feels like wearing a piece of history, yet it's entirely modern.",
              author: "The Curator",
              location: "CHICAGO, IL"
            },
            {
              quote: "I went in for one band. I left with a stack of four. No regrets, only brilliance.",
              author: "The Creative",
              location: "LOS ANGELES, CA"
            }
          ].map((testimonial, i) => (
            <div key={i} className="flex flex-col border-t border-espresso/10 pt-8">
              <div className="flex gap-1 text-gold mb-6">
                {[...Array(5)].map((_, j) => <span key={j}>★</span>)}
              </div>
              <p className="font-serif italic text-lg md:text-xl leading-relaxed mb-8 flex-grow">
                "{testimonial.quote}"
              </p>
              <div>
                <p className="text-sm font-semibold">{testimonial.author}</p>
                <p className="text-xs uppercase tracking-widest text-espresso/60">{testimonial.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
