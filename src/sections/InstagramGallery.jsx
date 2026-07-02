import React from 'react';

const InstagramGallery = () => {
  return (
    <section className="py-24 bg-ivory">
      <div className="text-center mb-12">
        <h4 className="uppercase tracking-widest text-xs font-semibold text-gold mb-2">Join Our World</h4>
        <a href="#" className="font-serif italic text-2xl hover:text-gold transition-colors">@MaisonDOr</a>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 w-full">
        {[
          "https://images.unsplash.com/photo-1599643478514-4a220268cc6a?q=80&w=400&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1605100804763-247f67b2548e?q=80&w=400&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=400&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1615655406736-b3f50ef90f9b?q=80&w=400&auto=format&fit=crop"
        ].map((img, i) => (
          <a key={i} href="#" className="aspect-square w-full relative group block overflow-hidden">
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
              style={{ backgroundImage: `url('${img}')` }}
            ></div>
            <div className="absolute inset-0 bg-espresso/0 group-hover:bg-espresso/20 transition-colors duration-300"></div>
          </a>
        ))}
      </div>
    </section>
  );
};

export default InstagramGallery;
