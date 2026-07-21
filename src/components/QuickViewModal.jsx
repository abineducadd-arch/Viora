import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { X, Heart, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import Image from './Image';

const QuickViewModal = ({ product, onClose }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[2] || null);
  const modalRef = useRef(null);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const handleKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [onClose]);

  const handleAddToCart = () => {
    addToCart(product, selectedSize, 1);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="absolute inset-0 bg-espresso/60 backdrop-blur-sm" onClick={onClose} />
      <div
        ref={modalRef}
        className="relative bg-ivory w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl flex flex-col md:flex-row"
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 hover:text-gold transition-colors"
        >
          <X size={20} />
        </button>

        {/* Image */}
        <div className="w-full md:w-1/2 aspect-square shrink-0">
          <Image
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full"
          />
        </div>

        {/* Content */}
        <div className="flex-1 p-8 flex flex-col justify-between">
          <div>
            <p className="uppercase tracking-widest text-[10px] font-semibold text-gold mb-2">
              {product.category}
            </p>
            <h2 className="font-serif text-2xl md:text-3xl mb-2">{product.name}</h2>
            <p className="text-xl font-sans mb-4">{product.priceDisplay}</p>
            {product.material && (
              <p className="text-sm text-espresso/60 uppercase tracking-wider mb-6">
                {product.carat && `${product.carat} · `}{product.material}
              </p>
            )}
            <p className="text-sm text-espresso/70 leading-relaxed font-sans mb-8">
              {product.description}
            </p>

            {/* Size Selector */}
            {product.sizes && product.sizes.length > 0 && (
              <div className="mb-8">
                <p className="text-xs uppercase tracking-widest font-semibold mb-3">
                  Ring Size <span className="text-gold font-serif italic normal-case tracking-normal">{selectedSize}</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`w-10 h-10 text-xs font-sans border transition-colors ${
                        selectedSize === size
                          ? 'bg-espresso text-ivory border-espresso'
                          : 'border-espresso/20 hover:border-espresso'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-3">
            <button
              onClick={handleAddToCart}
              className="w-full py-4 bg-espresso text-ivory text-xs uppercase tracking-widest font-semibold hover:bg-gold transition-colors duration-300"
            >
              Add to Cart
            </button>
            <button
              onClick={() => toggleWishlist(product)}
              className={`w-full py-4 border text-xs uppercase tracking-widest font-semibold transition-colors duration-300 flex items-center justify-center gap-2 ${
                isWishlisted(product.id)
                  ? 'border-gold text-gold'
                  : 'border-espresso/20 hover:border-espresso'
              }`}
            >
              <Heart size={14} fill={isWishlisted(product.id) ? 'currentColor' : 'none'} />
              {isWishlisted(product.id) ? 'Wishlisted' : 'Add to Wishlist'}
            </button>
            <Link
              to={`/product/${product.slug}`}
              onClick={onClose}
              className="flex items-center justify-center gap-2 text-xs uppercase tracking-widest font-semibold hover:text-gold transition-colors"
            >
              View Full Details <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickViewModal;
