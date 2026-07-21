import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import Image from '../components/Image';

const sans = { fontFamily: "sans-serif" };
const display = { fontFamily: "serif" };
const serif = { fontFamily: "serif" };

export function MagazineJournal() {
  const posts = [
    {
      t: "The Art of the Understated Wedding Band",
      cat: "Style Notes",
      img: "https://images.unsplash.com/photo-1770371915388-d90e6b84335e?crop=entropy&cs=tinysrgb&fit=max&fm=webp&q=80&w=900",
    },
    {
      t: "Inside Our New York Design Studio",
      cat: "Studio Diary",
      img: "https://images.unsplash.com/photo-1570653321841-462dd6268561?crop=entropy&cs=tinysrgb&fit=max&fm=webp&q=80&w=900",
    },
    {
      t: "The Evolution of the Eternity Band",
      cat: "The Edit",
      img: "https://images.unsplash.com/photo-1773134290548-e86562f13a7f?crop=entropy&cs=tinysrgb&fit=max&fm=webp&q=80&w=900",
    },
  ];

  return (
    <section className="py-24 px-8 bg-[#f0e8d8]">
      <div className="max-w-[1440px] mx-auto">
        <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
          <div>
            <p className="text-[#7a5a2e] uppercase mb-3" style={{ ...sans, fontSize: 11, letterSpacing: "0.4em" }}>
              The Journal
            </p>
            <h2 style={{ ...display, fontSize: "clamp(36px,4.5vw,60px)", letterSpacing: "0.04em" }} className="text-[#1a1410]">
              Notes & dispatches.
            </h2>
          </div>
          <Link to="/journal" className="uppercase underline underline-offset-8 decoration-[#7a5a2e]" style={{ ...sans, fontSize: 11, letterSpacing: "0.3em" }}>
            Explore The Journal →
          </Link>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {posts.map((p) => (
            <Link to={`/journal/${p.t.toLowerCase().replace(/\s+/g, '-')}`} key={p.t} className="group cursor-pointer block">
              <div className="aspect-[4/3] overflow-hidden mb-6">
                <Image src={p.img} alt={p.t} className="w-full h-full object-cover group-hover:scale-105 transition duration-[1.2s]" />
              </div>
              <p className="uppercase text-[#7a5a2e] mb-3" style={{ ...sans, fontSize: 10, letterSpacing: "0.3em" }}>
                {p.cat}
              </p>
              <h3 style={{ ...serif, fontSize: 26, fontStyle: "italic", fontWeight: 400, lineHeight: 1.2 }} className="text-[#1a1410] group-hover:text-[#7a5a2e] transition">
                {p.t}
              </h3>
              <p className="mt-4 inline-flex items-center gap-2 text-[#1a1410]" style={{ ...sans, fontSize: 11, letterSpacing: "0.25em" }}>
                READ <ChevronRight className="w-3 h-3" />
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default MagazineJournal;
