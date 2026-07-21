import React, { createContext, useContext, useCallback, useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useToast } from './ToastContext';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useLocalStorage('viora_cart', []);
  const { showToast } = useToast();

  const addToCart = useCallback((product, size = null, quantity = 1) => {
    setCartItems(prev => {
      const key = `${product.id}-${size}`;
      const existing = prev.find(i => i.key === key);
      if (existing) {
        return prev.map(i => i.key === key ? { ...i, quantity: i.quantity + quantity } : i);
      }
      return [...prev, { key, product, size, quantity }];
    });
    showToast(`${product.name} added to cart.`, 'success');
  }, [setCartItems, showToast]);

  const removeFromCart = useCallback((key) => {
    setCartItems(prev => prev.filter(i => i.key !== key));
    showToast('Item removed from cart.', 'info');
  }, [setCartItems, showToast]);

  const updateQty = useCallback((key, quantity) => {
    if (quantity < 1) return;
    setCartItems(prev => prev.map(i => i.key === key ? { ...i, quantity } : i));
  }, [setCartItems]);

  const clearCart = useCallback(() => {
    setCartItems([]);
  }, [setCartItems]);

  const cartCount = useMemo(() => cartItems.reduce((sum, i) => sum + i.quantity, 0), [cartItems]);
  const cartSubtotal = useMemo(() => cartItems.reduce((sum, i) => sum + i.product.price * i.quantity, 0), [cartItems]);
  const cartTotal = cartSubtotal; // add shipping logic later

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateQty, clearCart, cartCount, cartSubtotal, cartTotal }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
};
