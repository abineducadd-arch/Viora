import React from 'react';
import Image from '../components/Image';
import Instagram01 from '../assets/lifestyle/instagram-01.webp';
import Instagram02 from '../assets/lifestyle/instagram-02.webp';
import Instagram03 from '../assets/lifestyle/instagram-03.webp';
import Instagram04 from '../assets/lifestyle/instagram-04.webp';

const instagramImages = [Instagram01, Instagram02, Instagram03, Instagram04];

const InstagramGallery = () => {
  return (
    <section className="py-24 bg-ivory">
      <div className="text-center mb-12">
        <h4 className="uppercase tracking-widest text-xs font-semibold text-gold mb-2">Join Our World</h4>
        <a href="#" className="font-serif italic text-2xl hover:text-gold transition-colors">@Viora</a>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 w-full">
        {instagramImages.map((img, i) => (
          <a key={i} href="#" className="aspect-square w-full relative group block overflow-hidden">
            <Image src={img} alt={`Instagram ${i + 1}`} className="w-full h-full transition-transform duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 bg-espresso/0 group-hover:bg-espresso/20 transition-colors duration-300"></div>
          </a>
        ))}
      </div>
    </section>
  );
};

export default InstagramGallery;
