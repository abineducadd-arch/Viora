import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Eye } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import Image from './Image';

const ProductCard = ({ product, onQuickView }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const wishlisted = isWishlisted(product.id);

  return (
    <div className="group flex flex-col gap-4 cursor-pointer">
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-espresso/5">
        {/* Badge */}
        {product.badge && (
          <div className="absolute top-4 left-4 z-10 px-3 py-1 bg-ivory text-espresso text-xs uppercase tracking-widest font-semibold shadow-sm">
            {product.badge}
          </div>
        )}

        {/* Hover Actions */}
        <div className="absolute top-4 right-4 z-10 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0">
          <button
            onClick={(e) => { e.preventDefault(); toggleWishlist(product); }}
            className={`p-2 rounded-full shadow-sm transition-colors ${wishlisted ? 'bg-gold text-ivory' : 'bg-ivory text-espresso hover:bg-gold hover:text-ivory'}`}
            aria-label="Toggle Wishlist"
          >
            <Heart size={18} fill={wishlisted ? 'currentColor' : 'none'} />
          </button>
          {onQuickView && (
            <button
              onClick={(e) => { e.preventDefault(); onQuickView(product); }}
              className="p-2 bg-ivory text-espresso rounded-full hover:bg-gold hover:text-ivory transition-colors shadow-sm"
              aria-label="Quick View"
            >
              <Eye size={18} />
            </button>
          )}
        </div>

        {/* Image */}
        <Link to={`/product/${product.slug}`} className="block w-full h-full">
          <Image
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full transition-transform duration-1000 group-hover:scale-110"
          />
        </Link>

        {/* Quick Add */}
        <div className="absolute bottom-0 left-0 w-full p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out">
          <button
            onClick={() => addToCart(product, null, 1)}
            className="w-full py-3 bg-espresso text-ivory text-xs uppercase tracking-widest font-semibold hover:bg-gold transition-colors"
          >
            Quick Add
          </button>
        </div>
      </div>

      <Link to={`/product/${product.slug}`} className="flex flex-col gap-1">
        <div className="flex justify-between items-start">
          <h3 className="font-serif text-lg leading-tight group-hover:text-gold transition-colors">
            {product.name}
          </h3>
          <span className="font-sans text-sm shrink-0 ml-2">{product.priceDisplay}</span>
        </div>
        <p className="text-xs font-sans text-espresso/60 uppercase tracking-wider">
          {product.category}{product.carat ? ` • ${product.carat}` : ''}{product.material ? ` · ${product.material}` : ''}
        </p>
      </Link>
    </div>
  );
};

export default ProductCard;
