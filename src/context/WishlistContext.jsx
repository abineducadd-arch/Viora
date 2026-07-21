import React, { createContext, useContext, useCallback, useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useToast } from './ToastContext';
import { useCart } from './CartContext';

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const [wishlistItems, setWishlistItems] = useLocalStorage('viora_wishlist', []);
  const { showToast } = useToast();
  const { addToCart } = useCart();

  const toggleWishlist = useCallback((product) => {
    setWishlistItems(prev => {
      const exists = prev.find(i => i.id === product.id);
      if (exists) {
        showToast(`${product.name} removed from wishlist.`, 'info');
        return prev.filter(i => i.id !== product.id);
      }
      showToast(`${product.name} added to wishlist.`, 'success');
      return [...prev, product];
    });
  }, [setWishlistItems, showToast]);

  const removeFromWishlist = useCallback((productId) => {
    setWishlistItems(prev => prev.filter(i => i.id !== productId));
    showToast('Removed from wishlist.', 'info');
  }, [setWishlistItems, showToast]);

  const moveToCart = useCallback((product) => {
    addToCart(product, null, 1);
    setWishlistItems(prev => prev.filter(i => i.id !== product.id));
  }, [addToCart, setWishlistItems]);

  const isWishlisted = useCallback((productId) => {
    return wishlistItems.some(i => i.id === productId);
  }, [wishlistItems]);

  const wishlistCount = useMemo(() => wishlistItems.length, [wishlistItems]);

  return (
    <WishlistContext.Provider value={{ wishlistItems, toggleWishlist, removeFromWishlist, moveToCart, isWishlisted, wishlistCount }}>
      {children}
    </WishlistContext.Provider>
  );
}

export const useWishlist = () => {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist must be used within WishlistProvider');
  return ctx;
};
