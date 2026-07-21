import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { X, Search, ArrowRight, Clock } from 'lucide-react';
import { useSearch } from '../context/SearchContext';
import Image from './Image';

const popularSearches = ['Eternity Ring', 'Diamond Band', 'Wedding Band', 'Platinum', 'Emerald'];

const SearchModal = () => {
  const { isOpen, query, results, recentSearches, closeSearch, setQuery, addToHistory, clearHistory } = useSearch();
  const inputRef = useRef(null);
  const navigate = useNavigate();
  const [highlighted, setHighlighted] = useState(-1);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
    setHighlighted(-1);
  }, [isOpen]);

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setHighlighted(h => Math.min(h + 1, results.length - 1)); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setHighlighted(h => Math.max(h - 1, -1)); }
    if (e.key === 'Enter') {
      if (highlighted >= 0 && results[highlighted]) {
        handleProductClick(results[highlighted]);
      } else if (query.trim()) {
        addToHistory(query.trim());
        closeSearch();
      }
    }
    if (e.key === 'Escape') closeSearch();
  };

  const handleProductClick = (product) => {
    addToHistory(query);
    closeSearch();
    navigate(`/product/${product.slug}`);
  };

  const handlePopularClick = (term) => {
    setQuery(term);
    addToHistory(term);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[300] flex flex-col" onClick={(e) => { if (e.target === e.currentTarget) closeSearch(); }}>
      <div className="absolute inset-0 bg-ivory/98 backdrop-blur-md" />
      
      <div className="relative z-10 max-w-3xl mx-auto w-full px-4 pt-32 md:pt-40">
        {/* Close */}
        <button
          onClick={closeSearch}
          className="absolute top-8 right-4 p-2 hover:text-gold transition-colors"
        >
          <X size={20} />
        </button>

        {/* Input */}
        <div className="flex items-center gap-4 border-b-2 border-espresso pb-4 mb-8">
          <Search size={22} className="text-espresso/40 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search rings, gemstones, collections..."
            className="flex-1 bg-transparent text-2xl md:text-3xl font-serif font-light outline-none placeholder:text-espresso/30"
          />
          {query && (
            <button onClick={() => setQuery('')} className="p-1 hover:text-gold transition-colors">
              <X size={18} />
            </button>
          )}
        </div>

        {/* Results */}
        {query && results.length === 0 && (
          <div className="text-center py-12">
            <p className="font-serif italic text-2xl text-espresso/40 mb-2">No results found.</p>
            <p className="text-sm text-espresso/50">Try a different search term.</p>
          </div>
        )}

        {query && results.length > 0 && (
          <div className="flex flex-col gap-2 mb-8">
            <p className="text-[10px] uppercase tracking-widest text-espresso/50 mb-2">{results.length} result{results.length !== 1 ? 's' : ''}</p>
            {results.map((product, i) => (
              <button
                key={product.id}
                onClick={() => handleProductClick(product)}
                className={`flex items-center gap-4 p-3 text-left transition-colors ${highlighted === i ? 'bg-espresso/5' : 'hover:bg-espresso/5'}`}
              >
                <div className="w-16 h-16 shrink-0">
                  <Image src={product.images[0]} alt={product.name} className="w-full h-full" />
                </div>
                <div className="flex-1">
                  <p className="font-serif text-lg">{product.name}</p>
                  <p className="text-xs text-espresso/50 uppercase tracking-wider">{product.category}</p>
                </div>
                <span className="font-sans text-sm">{product.priceDisplay}</span>
                <ArrowRight size={16} className="text-espresso/30" />
              </button>
            ))}
          </div>
        )}

        {/* No query state */}
        {!query && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Recent Searches */}
            {recentSearches.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <p className="text-[10px] uppercase tracking-widest text-espresso/50">Recent</p>
                  <button onClick={clearHistory} className="text-[10px] uppercase tracking-widest text-espresso/40 hover:text-gold transition-colors">Clear</button>
                </div>
                <div className="flex flex-col gap-2">
                  {recentSearches.map((term, i) => (
                    <button
                      key={i}
                      onClick={() => handlePopularClick(term)}
                      className="flex items-center gap-3 text-left hover:text-gold transition-colors py-1"
                    >
                      <Clock size={14} className="text-espresso/30" />
                      <span className="font-serif text-lg">{term}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
            {/* Popular Searches */}
            <div>
              <p className="text-[10px] uppercase tracking-widest text-espresso/50 mb-4">Popular</p>
              <div className="flex flex-col gap-2">
                {popularSearches.map((term, i) => (
                  <button
                    key={i}
                    onClick={() => handlePopularClick(term)}
                    className="flex items-center gap-3 text-left hover:text-gold transition-colors py-1"
                  >
                    <Search size={14} className="text-espresso/30" />
                    <span className="font-serif text-lg">{term}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchModal;
