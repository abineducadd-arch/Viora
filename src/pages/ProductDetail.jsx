import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { Heart, Share2, ChevronLeft, ChevronRight, Minus, Plus, ArrowRight } from 'lucide-react';
import { getProductBySlug, getRelatedProducts } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import { useLocalStorage } from '../hooks/useLocalStorage';
import PageLayout from '../components/PageLayout';
import ProductGrid from '../components/ProductGrid';
import Image from '../components/Image';

const ProductDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const product = getProductBySlug(slug);
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const { showToast } = useToast();

  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('details');
  const [recentlyViewed, setRecentlyViewed] = useLocalStorage('viora_recently_viewed', []);

  useEffect(() => {
    if (!product) return;
    setActiveImage(0);
    setSelectedSize('');
    setQuantity(1);
    // Track recently viewed
    setRecentlyViewed(prev => {
      const filtered = prev.filter(p => p.id !== product.id);
      return [product, ...filtered].slice(0, 8);
    });
  }, [slug]);

  if (!product) {
    return (
      <PageLayout>
        <div className="min-h-screen pt-[160px] flex flex-col items-center justify-center text-center px-4">
          <p className="font-serif italic text-4xl text-espresso/40 mb-4">Piece not found.</p>
          <Link to="/" className="text-xs uppercase tracking-widest hover:text-gold transition-colors">Return Home</Link>
        </div>
      </PageLayout>
    );
  }

  const related = getRelatedProducts(product, 4);
  const prevImg = () => setActiveImage(i => (i - 1 + product.images.length) % product.images.length);
  const nextImg = () => setActiveImage(i => (i + 1) % product.images.length);

  const handleAddToCart = () => {
    if (product.sizes?.length && !selectedSize) {
      showToast('Please select a ring size.', 'error');
      return;
    }
    addToCart(product, selectedSize, quantity);
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    showToast('Link copied to clipboard.', 'info');
  };

  const recentOther = recentlyViewed.filter(p => p.id !== product.id).slice(0, 4);

  return (
    <PageLayout>
      <Helmet>
        <title>{product.name} | Viora</title>
        <meta name="description" content={product.description} />
      </Helmet>

      <div className="pt-[140px] lg:pt-[160px]">
        {/* Breadcrumb */}
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-4">
          <nav className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-espresso/50">
            <Link to="/" className="hover:text-gold transition-colors">Home</Link>
            <span>/</span>
            <Link to={`/${product.categorySlug}`} className="hover:text-gold transition-colors">{product.category}</Link>
            <span>/</span>
            <span className="text-espresso">{product.name}</span>
          </nav>
        </div>

        {/* Main Product Section */}
        <section className="max-w-7xl mx-auto px-4 lg:px-8 pb-24 md:pb-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">

            {/* Left: Image Gallery */}
            <div className="flex flex-col gap-4">
              {/* Main Image */}
              <div className="relative aspect-square overflow-hidden bg-espresso/5 group">
                <Image 
                  src={product.images[activeImage]} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                  loading="eager"
                />
                {/* Nav Arrows */}
                {product.images.length > 1 && (
                  <>
                    <button
                      onClick={prevImg}
                      className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-ivory/80 hover:bg-ivory transition-colors shadow-sm opacity-0 group-hover:opacity-100"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      onClick={nextImg}
                      className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-ivory/80 hover:bg-ivory transition-colors shadow-sm opacity-0 group-hover:opacity-100"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </>
                )}
                {/* Dot indicators */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
                  {product.images.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImage(i)}
                      className={`w-1.5 h-1.5 rounded-full transition-colors ${i === activeImage ? 'bg-espresso' : 'bg-espresso/30'}`}
                    />
                  ))}
                </div>
              </div>
              {/* Thumbnails */}
              <div className="grid grid-cols-3 gap-3">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`aspect-square border-2 transition-colors ${i === activeImage ? 'border-espresso' : 'border-transparent'}`}
                  >
                    <Image src={img} alt={`${product.name} thumbnail ${i}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Right: Product Info */}
            <div className="flex flex-col">
              <p className="text-[10px] uppercase tracking-[0.2em] text-gold font-semibold mb-2">{product.category}</p>
              <h1 className="font-serif text-4xl md:text-5xl font-light mb-3">{product.name}</h1>
              <p className="text-2xl font-sans mb-4">{product.priceDisplay}</p>

              {/* Material details */}
              {(product.carat || product.material || product.stone) && (
                <div className="flex gap-6 mb-6 pb-6 border-b border-espresso/10">
                  {product.carat && (
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-espresso/50 mb-1">Carat</p>
                      <p className="text-sm font-sans">{product.carat}</p>
                    </div>
                  )}
                  {product.material && (
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-espresso/50 mb-1">Metal</p>
                      <p className="text-sm font-sans">{product.material}</p>
                    </div>
                  )}
                  {product.stone && (
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-espresso/50 mb-1">Stone</p>
                      <p className="text-sm font-sans">{product.stone}</p>
                    </div>
                  )}
                </div>
              )}

              <p className="text-sm text-espresso/70 leading-relaxed font-sans mb-8">{product.description}</p>

              {/* Ring Size Selector */}
              {product.sizes && product.sizes.length > 0 && (
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-xs uppercase tracking-widest font-semibold">Ring Size</p>
                    <button className="text-xs text-espresso/40 hover:text-gold transition-colors underline">Size Guide</button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map(size => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`w-11 h-11 text-xs font-sans border transition-colors ${
                          selectedSize === size
                            ? 'bg-espresso text-ivory border-espresso'
                            : 'border-espresso/20 hover:border-espresso'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                  {!selectedSize && (
                    <p className="text-[10px] text-espresso/40 mt-2 uppercase tracking-wider">Please select a size</p>
                  )}
                </div>
              )}

              {/* Quantity */}
              <div className="mb-8">
                <p className="text-xs uppercase tracking-widest font-semibold mb-3">Quantity</p>
                <div className="flex items-center border border-espresso/20 w-fit">
                  <button
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    className="p-3 hover:text-gold transition-colors"
                    disabled={quantity <= 1}
                  >
                    <Minus size={14} />
                  </button>
                  <span className="px-6 text-sm font-sans">{quantity}</span>
                  <button
                    onClick={() => setQuantity(q => q + 1)}
                    className="p-3 hover:text-gold transition-colors"
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col gap-3 mb-8">
                <button
                  onClick={handleAddToCart}
                  className="w-full py-4 bg-espresso text-ivory text-xs uppercase tracking-widest font-semibold hover:bg-gold transition-colors duration-300"
                >
                  Add to Cart
                </button>
                <div className="flex gap-3">
                  <button
                    onClick={() => toggleWishlist(product)}
                    className={`flex-1 py-4 border text-xs uppercase tracking-widest font-semibold transition-colors duration-300 flex items-center justify-center gap-2 ${
                      isWishlisted(product.id) ? 'border-gold text-gold' : 'border-espresso/20 hover:border-espresso'
                    }`}
                  >
                    <Heart size={14} fill={isWishlisted(product.id) ? 'currentColor' : 'none'} />
                    {isWishlisted(product.id) ? 'Saved' : 'Save'}
                  </button>
                  <button
                    onClick={handleShare}
                    className="py-4 px-5 border border-espresso/20 hover:border-espresso transition-colors text-xs uppercase tracking-widest font-semibold flex items-center gap-2"
                  >
                    <Share2 size={14} /> Share
                  </button>
                </div>
              </div>

              {/* Details Tabs */}
              <div className="border-t border-espresso/10">
                <div className="flex gap-0 border-b border-espresso/10">
                  {['details', 'care', 'shipping'].map(tab => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`px-6 py-4 text-[10px] uppercase tracking-widest font-semibold transition-colors ${
                        activeTab === tab ? 'text-espresso border-b-2 border-espresso' : 'text-espresso/50 hover:text-espresso'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
                <div className="py-6">
                  {activeTab === 'details' && (
                    <ul className="flex flex-col gap-2">
                      {product.details?.map((d, i) => (
                        <li key={i} className="flex items-center gap-3 text-sm text-espresso/70">
                          <span className="w-1 h-1 rounded-full bg-gold shrink-0" />
                          {d}
                        </li>
                      ))}
                    </ul>
                  )}
                  {activeTab === 'care' && (
                    <p className="text-sm text-espresso/70 leading-relaxed">{product.care}</p>
                  )}
                  {activeTab === 'shipping' && (
                    <p className="text-sm text-espresso/70 leading-relaxed">{product.shipping}</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="py-16 md:py-24 px-4 lg:px-8 border-t border-espresso/10">
            <div className="max-w-7xl mx-auto">
              <div className="flex items-end justify-between mb-12">
                <div>
                  <h4 className="text-[10px] uppercase tracking-widest text-gold font-semibold mb-2">You May Also Like</h4>
                  <h2 className="text-3xl md:text-4xl font-serif font-light">Related Pieces.</h2>
                </div>
                <Link
                  to={`/${product.categorySlug}`}
                  className="group flex items-center gap-2 text-[10px] uppercase tracking-widest hover:text-gold transition-colors pb-1 border-b border-espresso hover:border-gold"
                >
                  View All <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
              <ProductGrid products={related} columns={4} />
            </div>
          </section>
        )}

        {/* Recently Viewed */}
        {recentOther.length > 0 && (
          <section className="py-16 md:py-24 px-4 lg:px-8 border-t border-espresso/10">
            <div className="max-w-7xl mx-auto">
              <h4 className="text-[10px] uppercase tracking-widest text-gold font-semibold mb-2">Recently Viewed</h4>
              <h2 className="text-3xl md:text-4xl font-serif font-light mb-12">Pieces You've Explored.</h2>
              <ProductGrid products={recentOther} columns={4} />
            </div>
          </section>
        )}
      </div>
    </PageLayout>
  );
};

export default ProductDetail;
