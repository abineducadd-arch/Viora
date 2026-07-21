import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ProductCard from './ProductCard';
import QuickViewModal from './QuickViewModal';

gsap.registerPlugin(ScrollTrigger);

const ProductGrid = ({ products, title, columns = 4 }) => {
  const gridRef = useRef(null);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  useEffect(() => {
    if (!gridRef.current || !products.length) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(gridRef.current.children,
        { y: 50, autoAlpha: 0 },
        {
          y: 0, autoAlpha: 1, duration: 1, stagger: 0.12, ease: 'power3.out',
          scrollTrigger: { trigger: gridRef.current, start: 'top 80%' }
        }
      );
    });
    return () => ctx.revert();
  }, [products]);

  const colClass = {
    2: 'grid-cols-1 sm:grid-cols-2',
    3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
  }[columns] || 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4';

  return (
    <>
      <div
        ref={gridRef}
        className={`grid ${colClass} gap-6 md:gap-8`}
      >
        {products.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            onQuickView={setQuickViewProduct}
          />
        ))}
      </div>
      {quickViewProduct && (
        <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
      )}
    </>
  );
};

export default ProductGrid;
