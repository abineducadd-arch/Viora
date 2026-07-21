import React, { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, Minus, Plus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import Image from './Image';

const CartDrawer = ({ isOpen, onClose }) => {
  const { cartItems, removeFromCart, updateQty, cartSubtotal, cartCount } = useCart();
  const drawerRef = useRef(null);

  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const formatPrice = (n) => `$${n.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 z-[150] bg-espresso/40 backdrop-blur-sm transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />

      {/* Drawer */}
      <div
        ref={drawerRef}
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-ivory z-[160] flex flex-col shadow-2xl transition-transform duration-500 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-6 border-b border-espresso/10">
          <div className="flex items-center gap-3">
            <ShoppingBag size={18} />
            <h2 className="font-serif text-xl">Your Cart</h2>
            {cartCount > 0 && (
              <span className="bg-gold text-ivory text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-sans">
                {cartCount}
              </span>
            )}
          </div>
          <button onClick={onClose} className="p-2 hover:text-gold transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center gap-6">
              <ShoppingBag size={48} className="text-espresso/20" />
              <div>
                <p className="font-serif italic text-2xl text-espresso/50 mb-2">Your cart is empty.</p>
                <p className="text-sm text-espresso/40">Add something beautiful.</p>
              </div>
              <button
                onClick={onClose}
                className="bg-espresso text-ivory px-8 py-3 text-xs uppercase tracking-widest font-semibold hover:bg-gold transition-colors"
              >
                Explore Collection
              </button>
            </div>
          ) : (
            <div className="flex flex-col divide-y divide-espresso/10">
              {cartItems.map(item => (
                <div key={item.key} className="py-6 flex gap-4">
                  <div className="w-20 h-24 shrink-0">
                    <Image src={item.product.images[0]} alt={item.product.name} className="w-full h-full" />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <p className="font-serif text-base leading-tight mb-1">{item.product.name}</p>
                      {item.size && <p className="text-xs text-espresso/50 uppercase tracking-wider">Size {item.size}</p>}
                      <p className="text-xs text-espresso/50">{item.product.material}</p>
                    </div>
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center border border-espresso/20">
                        <button
                          onClick={() => updateQty(item.key, item.quantity - 1)}
                          className="p-2 hover:text-gold transition-colors"
                          disabled={item.quantity <= 1}
                        >
                          <Minus size={12} />
                        </button>
                        <span className="px-3 text-sm font-sans">{item.quantity}</span>
                        <button
                          onClick={() => updateQty(item.key, item.quantity + 1)}
                          className="p-2 hover:text-gold transition-colors"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-sans text-sm">{formatPrice(item.product.price * item.quantity)}</span>
                        <button
                          onClick={() => removeFromCart(item.key)}
                          className="text-espresso/30 hover:text-espresso transition-colors"
                        >
                          <X size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div className="px-6 py-6 border-t border-espresso/10">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs uppercase tracking-widest text-espresso/60">Subtotal</span>
              <span className="font-sans font-medium">{formatPrice(cartSubtotal)}</span>
            </div>
            <p className="text-xs text-espresso/40 mb-6">Shipping & taxes calculated at checkout</p>
            <Link
              to="/cart"
              onClick={onClose}
              className="flex items-center justify-center gap-2 w-full py-4 bg-espresso text-ivory text-xs uppercase tracking-widest font-semibold hover:bg-gold transition-colors duration-300 mb-3"
            >
              View Cart & Checkout <ArrowRight size={14} />
            </Link>
            <button
              onClick={onClose}
              className="w-full text-center text-xs uppercase tracking-widest text-espresso/50 hover:text-espresso transition-colors py-2"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default CartDrawer;
