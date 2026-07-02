import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Heart, Eye, ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const products = [
  {
    id: 1,
    name: "Ethereal Eternity",
    category: "DIAMOND ETERNITY",
    price: "$24,800",
    material: "5.8 ct · Platinum",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b2548e?q=80&w=800&auto=format&fit=crop",
    badge: "MOST COVETED"
  },
  {
    id: 2,
    name: "Luminous Halo Band",
    category: "PAVÉ WEDDING BAND",
    price: "$6,420",
    material: "1.4 ct · 18k Yellow Gold",
    image: "https://images.unsplash.com/photo-1599643478514-4a220268cc6a?q=80&w=800&auto=format&fit=crop",
    badge: "NEW ARRIVAL"
  },
  {
    id: 3,
    name: "Horizon Band",
    category: "CHANNEL SET ETERNITY",
    price: "$12,950",
    material: "3.2 ct · Platinum",
    image: "https://images.unsplash.com/photo-1588629737119-3540ebf5139a?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 4,
    name: "Refined Band",
    category: "CLASSIC WEDDING BAND",
    price: "$3,200",
    material: "— · 18k Rose Gold",
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800&auto=format&fit=crop"
  }
];

const ProductCard = ({ product }) => {
  return (
    <div className="group flex flex-col gap-4 cursor-pointer">
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-espresso/5">
        {/* Badges */}
        {product.badge && (
          <div className="absolute top-4 left-4 z-10 px-3 py-1 bg-ivory text-espresso text-xs uppercase tracking-widest font-semibold shadow-sm">
            {product.badge}
          </div>
        )}

        {/* Hover Actions */}
        <div className="absolute top-4 right-4 z-10 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-x-4 group-hover:translate-x-0">
          <button className="p-2 bg-ivory text-espresso rounded-full hover:bg-gold hover:text-ivory transition-colors shadow-sm" aria-label="Add to Wishlist">
            <Heart size={18} />
          </button>
          <button className="p-2 bg-ivory text-espresso rounded-full hover:bg-gold hover:text-ivory transition-colors shadow-sm" aria-label="Quick View">
            <Eye size={18} />
          </button>
        </div>

        {/* Image with zoom on hover */}
        <div 
          className="w-full h-full bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"
          style={{ backgroundImage: `url('${product.image}')` }}
        ></div>

        {/* Quick Add Button overlay at bottom */}
        <div className="absolute bottom-0 left-0 w-full p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out">
          <button className="w-full py-3 bg-espresso text-ivory text-xs uppercase tracking-widest font-semibold hover:bg-gold transition-colors">
            Quick Add
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <div className="flex justify-between items-start">
          <h3 className="font-serif text-lg leading-tight group-hover:text-gold transition-colors">
            {product.name}
          </h3>
          <span className="font-sans text-sm">{product.price}</span>
        </div>
        <p className="text-xs font-sans text-espresso/60 uppercase tracking-wider">
          {product.category} • {product.material}
        </p>
      </div>
    </div>
  );
};

const FeaturedProducts = () => {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Stagger Cards
      const cards = gridRef.current.children;
      gsap.fromTo(cards,
        { y: 50, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 1,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 75%",
          }
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="pb-24 md:pb-32 bg-ivory text-espresso px-4 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
