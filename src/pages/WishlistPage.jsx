import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { Heart, ShoppingBag, X, ArrowRight } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import PageLayout from '../components/PageLayout';
import Image from '../components/Image';

const WishlistPage = () => {
  const { wishlistItems, removeFromWishlist, moveToCart } = useWishlist();

  return (
    <PageLayout>
      <Helmet>
        <title>Wishlist | Viora</title>
      </Helmet>

      <div className="pt-[140px] lg:pt-[160px] min-h-screen bg-ivory">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-16 md:py-24">
          {/* Header */}
          <div className="mb-12">
            <h4 className="uppercase tracking-widest text-xs font-semibold text-gold mb-2">Your Saved Pieces</h4>
            <h1 className="text-4xl md:text-5xl font-serif font-light">Wishlist</h1>
          </div>

          {wishlistItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-center border border-espresso/10">
              <Heart size={64} className="text-espresso/15 mb-8" />
              <h2 className="font-serif italic text-3xl text-espresso/50 mb-3">Nothing saved yet.</h2>
              <p className="text-sm text-espresso/40 mb-8">Save pieces you love and return to them anytime.</p>
              <Link
                to="/eternity"
                className="bg-espresso text-ivory px-10 py-4 text-xs uppercase tracking-widest font-semibold hover:bg-gold transition-colors"
              >
                Explore Collection
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {wishlistItems.map(product => (
                <div key={product.id} className="group flex flex-col gap-4">
                  {/* Image */}
                  <div className="relative aspect-[3/4] overflow-hidden bg-espresso/5">
                    <Link to={`/product/${product.slug}`} className="w-full h-full block">
                      <Image 
                        src={product.images[0]} 
                        alt={product.name} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                      />
                    </Link>
                    {/* Remove button */}
                    <button
                      onClick={() => removeFromWishlist(product.id)}
                      className="absolute top-3 right-3 p-2 bg-ivory/90 hover:bg-espresso hover:text-ivory transition-colors rounded-full shadow-sm"
                      aria-label="Remove from wishlist"
                    >
                      <X size={14} />
                    </button>
                  </div>

                  {/* Info */}
                  <div>
                    <Link to={`/product/${product.slug}`}>
                      <h3 className="font-serif text-lg hover:text-gold transition-colors">{product.name}</h3>
                    </Link>
                    <p className="text-xs text-espresso/50 uppercase tracking-wider mb-2">{product.category}</p>
                    <p className="text-sm font-sans mb-4">{product.priceDisplay}</p>

                    <div className="flex flex-col gap-2">
                      <button
                        onClick={() => moveToCart(product)}
                        className="w-full py-3 bg-espresso text-ivory text-xs uppercase tracking-widest font-semibold hover:bg-gold transition-colors flex items-center justify-center gap-2"
                      >
                        <ShoppingBag size={14} /> Move to Cart
                      </button>
                      <Link
                        to={`/product/${product.slug}`}
                        className="w-full py-3 border border-espresso/20 text-xs uppercase tracking-widest font-semibold hover:border-espresso transition-colors flex items-center justify-center gap-2"
                      >
                        View Details <ArrowRight size={12} />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </PageLayout>
  );
};

export default WishlistPage;
