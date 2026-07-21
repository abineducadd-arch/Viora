import React, { createContext, useContext, useState, useCallback } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { searchProducts } from '../data/products';

const SearchContext = createContext(null);

export function SearchProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQueryState] = useState('');
  const [results, setResults] = useState([]);
  const [recentSearches, setRecentSearches] = useLocalStorage('viora_searches', []);

  const openSearch = useCallback(() => {
    setIsOpen(true);
    document.body.style.overflow = 'hidden';
  }, []);

  const closeSearch = useCallback(() => {
    setIsOpen(false);
    setQueryState('');
    setResults([]);
    document.body.style.overflow = '';
  }, []);

  const setQuery = useCallback((q) => {
    setQueryState(q);
    if (q.trim().length > 0) {
      setResults(searchProducts(q));
    } else {
      setResults([]);
    }
  }, []);

  const addToHistory = useCallback((term) => {
    if (!term.trim()) return;
    setRecentSearches(prev => {
      const filtered = prev.filter(s => s !== term);
      return [term, ...filtered].slice(0, 5);
    });
  }, [setRecentSearches]);

  const clearHistory = useCallback(() => {
    setRecentSearches([]);
  }, [setRecentSearches]);

  return (
    <SearchContext.Provider value={{ isOpen, query, results, recentSearches, openSearch, closeSearch, setQuery, addToHistory, clearHistory }}>
      {children}
    </SearchContext.Provider>
  );
}

export const useSearch = () => {
  const ctx = useContext(SearchContext);
  if (!ctx) throw new Error('useSearch must be used within SearchProvider');
  return ctx;
};
