import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  { q: "What is included with my Maison D'Or ring?", a: "Every Maison D'Or ring arrives in our signature velvet box, accompanied by a GIA certificate, a certificate of authenticity, and a lifetime care guide." },
  { q: "How long does a bespoke ring take?", a: "The bespoke process typically takes 6 to 8 weeks from the initial consultation to the final delivery, depending on the complexity of the design." },
  { q: "Do you offer financing?", a: "Yes, we offer complimentary financing options through our partnered luxury concierges for qualified clients." },
  { q: "Where are your rings made?", a: "Every piece is handcrafted in our New York studio by master jewelers with an average of 22 years' experience." }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(3); // Pre-open the last one as per screenshot

  return (
    <section className="py-24 md:py-32 bg-ivory text-espresso px-4 border-t border-espresso/10">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16 md:mb-20">
          <h4 className="uppercase tracking-widest text-xs font-semibold text-gold mb-4">Frequently Asked</h4>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-light">The details.</h2>
        </div>

        <div className="flex flex-col gap-2">
          {faqs.map((faq, index) => (
            <div key={index} className="border-b border-espresso/10">
              <button 
                className="w-full py-6 flex justify-between items-center text-left hover:text-gold transition-colors"
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
              >
                <span className="font-serif italic text-lg md:text-xl pr-8">{faq.q}</span>
                {openIndex === index ? <Minus size={20} className="shrink-0" /> : <Plus size={20} className="shrink-0" />}
              </button>
              <div 
                className={`overflow-hidden transition-all duration-500 ease-in-out ${openIndex === index ? 'max-h-40 pb-6 opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <p className="text-sm text-espresso/70 leading-relaxed font-sans pr-12">{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
