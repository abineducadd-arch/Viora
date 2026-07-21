import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { Minus, Plus, X, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import PageLayout from '../components/PageLayout';
import Newsletter from '../sections/Newsletter';
import Image from '../components/Image';

const CartPage = () => {
  const { cartItems, removeFromCart, updateQty, clearCart, cartSubtotal, cartTotal, cartCount } = useCart();
  const formatPrice = (n) => `$${n.toLocaleString('en-US', { minimumFractionDigits: 0 })}`;
  const shipping = cartSubtotal > 10000 ? 0 : 295;
  const total = cartSubtotal + shipping;

  return (
    <PageLayout>
      <Helmet>
        <title>Cart | Viora</title>
      </Helmet>

      <div className="pt-[140px] lg:pt-[160px] min-h-screen bg-ivory">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-16 md:py-24">
          {/* Header */}
          <div className="mb-12">
            <h4 className="uppercase tracking-widest text-xs font-semibold text-gold mb-2">Your Selection</h4>
            <h1 className="text-4xl md:text-5xl font-serif font-light">Shopping Cart</h1>
          </div>

          {cartItems.length === 0 ? (
            /* Empty State */
            <div className="flex flex-col items-center justify-center py-24 text-center border border-espresso/10">
              <ShoppingBag size={64} className="text-espresso/15 mb-8" />
              <h2 className="font-serif italic text-3xl text-espresso/50 mb-3">Your cart is empty.</h2>
              <p className="text-sm text-espresso/40 mb-8">There is nothing here yet. Let us help you find something beautiful.</p>
              <Link
                to="/eternity"
                className="bg-espresso text-ivory px-10 py-4 text-xs uppercase tracking-widest font-semibold hover:bg-gold transition-colors"
              >
                Explore Collection
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
              {/* Cart Items */}
              <div className="lg:col-span-2">
                {/* Table Header */}
                <div className="hidden md:grid grid-cols-4 gap-4 pb-4 border-b border-espresso/10 text-[10px] uppercase tracking-widest text-espresso/50">
                  <span className="col-span-2">Product</span>
                  <span className="text-center">Quantity</span>
                  <span className="text-right">Total</span>
                </div>

                <div className="flex flex-col divide-y divide-espresso/10">
                  {cartItems.map(item => (
                    <div key={item.key} className="py-8 grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
                      {/* Product Info */}
                      <div className="col-span-2 flex gap-5">
                        <Link to={`/product/${item.product.slug}`} className="w-20 h-24 md:w-24 md:h-28 shrink-0">
                          <Image src={item.product.images[0]} alt={item.product.name} className="w-full h-full" />
                        </Link>
                        <div className="flex flex-col justify-between py-1">
                          <div>
                            <Link to={`/product/${item.product.slug}`}>
                              <h3 className="font-serif text-lg hover:text-gold transition-colors">{item.product.name}</h3>
                            </Link>
                            <p className="text-xs text-espresso/50 uppercase tracking-wider mt-1">{item.product.category}</p>
                            {item.size && <p className="text-xs text-espresso/50 mt-1">Size: {item.size}</p>}
                            <p className="text-sm mt-1">{item.product.priceDisplay}</p>
                          </div>
                          <button
                            onClick={() => removeFromCart(item.key)}
                            className="flex items-center gap-1 text-[10px] uppercase tracking-widest text-espresso/40 hover:text-espresso transition-colors mt-2 w-fit"
                          >
                            <X size={10} /> Remove
                          </button>
                        </div>
                      </div>

                      {/* Quantity */}
                      <div className="flex items-center justify-start md:justify-center">
                        <div className="flex items-center border border-espresso/20">
                          <button
                            onClick={() => updateQty(item.key, item.quantity - 1)}
                            className="p-2.5 hover:text-gold transition-colors"
                            disabled={item.quantity <= 1}
                          >
                            <Minus size={12} />
                          </button>
                          <span className="px-4 text-sm font-sans min-w-[2rem] text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateQty(item.key, item.quantity + 1)}
                            className="p-2.5 hover:text-gold transition-colors"
                          >
                            <Plus size={12} />
                          </button>
                        </div>
                      </div>

                      {/* Line Total */}
                      <div className="text-right">
                        <span className="font-sans">{formatPrice(item.product.price * item.quantity)}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Clear Cart */}
                <div className="pt-6 border-t border-espresso/10 flex justify-between items-center">
                  <button
                    onClick={clearCart}
                    className="text-[10px] uppercase tracking-widest text-espresso/40 hover:text-espresso transition-colors"
                  >
                    Clear Cart
                  </button>
                  <Link
                    to="/eternity"
                    className="text-[10px] uppercase tracking-widest text-espresso/60 hover:text-gold transition-colors flex items-center gap-2"
                  >
                    Continue Shopping <ArrowRight size={12} />
                  </Link>
                </div>
              </div>

              {/* Order Summary */}
              <div>
                <div className="border border-espresso/10 p-8 sticky top-40">
                  <h3 className="font-serif text-2xl mb-8">Order Summary</h3>
                  <div className="flex flex-col gap-4 mb-6 pb-6 border-b border-espresso/10">
                    <div className="flex justify-between text-sm">
                      <span className="text-espresso/60">Subtotal ({cartCount} item{cartCount !== 1 ? 's' : ''})</span>
                      <span>{formatPrice(cartSubtotal)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-espresso/60">Shipping</span>
                      <span>{shipping === 0 ? 'Complimentary' : formatPrice(shipping)}</span>
                    </div>
                    {cartSubtotal < 10000 && (
                      <p className="text-[10px] text-espresso/40 uppercase tracking-wider">
                        Add {formatPrice(10000 - cartSubtotal)} for complimentary shipping
                      </p>
                    )}
                  </div>
                  <div className="flex justify-between mb-8">
                    <span className="font-semibold uppercase tracking-widest text-xs">Total</span>
                    <span className="font-sans text-lg">{formatPrice(total)}</span>
                  </div>
                  <button className="w-full py-4 bg-espresso text-ivory text-xs uppercase tracking-widest font-semibold hover:bg-gold transition-colors duration-300 mb-3">
                    Proceed to Checkout
                  </button>
                  <p className="text-[10px] text-center text-espresso/40 uppercase tracking-wider">
                    GIA certified · Insured shipping · Free returns
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      <Newsletter />
    </PageLayout>
  );
};

export default CartPage;
