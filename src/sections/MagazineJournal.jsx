import React from 'react';
import { ArrowRight } from 'lucide-react';

const MagazineJournal = () => {
  return (
    <section className="py-24 md:py-32 bg-ivory text-espresso px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h4 className="uppercase tracking-widest text-xs font-semibold text-gold mb-4">The Journal</h4>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-light leading-none">Notes & dispatches.</h2>
          </div>
          <button className="group flex items-center gap-3 text-sm font-semibold uppercase tracking-widest hover:text-gold transition-colors duration-300 pb-2 border-b border-espresso hover:border-gold">
            Explore The Journal
            <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform duration-300" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: "The Art of the Understated Wedding Band",
              category: "Style Notes",
              image: "https://images.unsplash.com/photo-1605100804763-247f67b2548e?q=80&w=800&auto=format&fit=crop"
            },
            {
              title: "A Day with Our New York Design Studio",
              category: "Studio Diary",
              image: "https://images.unsplash.com/photo-1599643477874-5c866f5c5315?q=80&w=800&auto=format&fit=crop"
            },
            {
              title: "The Evolution of the Eternity Band",
              category: "The Edit",
              image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800&auto=format&fit=crop"
            }
          ].map((post, i) => (
            <div key={i} className="group cursor-pointer">
              <div className="aspect-[4/3] w-full overflow-hidden mb-6">
                <div 
                  className="w-full h-full bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
                  style={{ backgroundImage: `url('${post.image}')` }}
                ></div>
              </div>
              <p className="text-xs font-semibold uppercase tracking-widest text-gold mb-3">{post.category}</p>
              <h3 className="font-serif italic text-2xl group-hover:text-gold transition-colors">{post.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MagazineJournal;
