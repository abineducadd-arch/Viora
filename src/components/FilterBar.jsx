import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const metals = ['All Metals', 'Platinum', '18k Yellow Gold', '18k White Gold', '18k Rose Gold'];
const stones = ['All Stones', 'Diamond', 'Emerald', 'Sapphire', 'Ruby'];
const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'best', label: 'Best Selling' },
];

const FilterBar = ({ onFilterChange, onSortChange }) => {
  const [selectedMetal, setSelectedMetal] = useState('All Metals');
  const [selectedStone, setSelectedStone] = useState('All Stones');
  const [selectedSort, setSelectedSort] = useState('featured');
  const [priceRange, setPriceRange] = useState([0, 50000]);

  const handleMetal = (metal) => {
    setSelectedMetal(metal);
    onFilterChange?.({ metal, stone: selectedStone, priceRange });
  };
  const handleStone = (stone) => {
    setSelectedStone(stone);
    onFilterChange?.({ metal: selectedMetal, stone, priceRange });
  };
  const handleSort = (e) => {
    setSelectedSort(e.target.value);
    onSortChange?.(e.target.value);
  };

  return (
    <div className="py-8 border-b border-espresso/10 px-4 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
        {/* Filters */}
        <div className="flex flex-wrap gap-3 items-center">
          <span className="text-[10px] uppercase tracking-widest text-espresso/50 mr-2">Filter:</span>

          {/* Metal */}
          <div className="relative">
            <select
              value={selectedMetal}
              onChange={(e) => handleMetal(e.target.value)}
              className="appearance-none bg-transparent border border-espresso/20 text-xs uppercase tracking-wider px-4 py-2 pr-8 cursor-pointer hover:border-espresso transition-colors focus:outline-none"
            >
              {metals.map(m => <option key={m} value={m}>{m}</option>)}
            </select>
            <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* Stone */}
          <div className="relative">
            <select
              value={selectedStone}
              onChange={(e) => handleStone(e.target.value)}
              className="appearance-none bg-transparent border border-espresso/20 text-xs uppercase tracking-wider px-4 py-2 pr-8 cursor-pointer hover:border-espresso transition-colors focus:outline-none"
            >
              {stones.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* Active filters display */}
          {(selectedMetal !== 'All Metals' || selectedStone !== 'All Stones') && (
            <button
              onClick={() => { handleMetal('All Metals'); handleStone('All Stones'); }}
              className="text-[10px] uppercase tracking-widest text-espresso/40 hover:text-gold transition-colors border-b border-espresso/20"
            >
              Clear Filters
            </button>
          )}
        </div>

        {/* Sort */}
        <div className="relative">
          <select
            value={selectedSort}
            onChange={handleSort}
            className="appearance-none bg-transparent border border-espresso/20 text-xs uppercase tracking-wider px-4 py-2 pr-8 cursor-pointer hover:border-espresso transition-colors focus:outline-none"
          >
            {sortOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
          <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
      </div>
    </div>
  );
};

export default FilterBar;
