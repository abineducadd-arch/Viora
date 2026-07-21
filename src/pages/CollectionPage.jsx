import React, { useState, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { getCategoryBySlug, getProductsByCategory, products } from '../data/products';
import PageLayout from '../components/PageLayout';
import PageHero from '../components/PageHero';
import ProductGrid from '../components/ProductGrid';
import FilterBar from '../components/FilterBar';
import Newsletter from '../sections/Newsletter';
import Testimonials from '../sections/Testimonials';
import EternityCollection from '../assets/collections/eternity-collection.webp';

const CollectionPage = () => {
  const location = useLocation();
  // Extract category slug from the URL path (e.g. /eternity -> eternity, /pave-bands -> pave-bands)
  const categorySlug = location.pathname.replace('/', '');
  const categoryData = getCategoryBySlug(categorySlug);

  const [filters, setFilters] = useState({ metal: 'All Metals', stone: 'All Stones' });
  const [sort, setSort] = useState('featured');

  const categoryProducts = useMemo(() => {
    let items = categorySlug ? getProductsByCategory(categorySlug) : [...products];
    if (!items.length) items = [...products];

    // Apply filters
    if (filters.metal !== 'All Metals') {
      items = items.filter(p => p.material === filters.metal);
    }
    if (filters.stone !== 'All Stones') {
      items = items.filter(p => p.stone === filters.stone);
    }

    // Apply sort
    switch (sort) {
      case 'price-asc': return [...items].sort((a, b) => a.price - b.price);
      case 'price-desc': return [...items].sort((a, b) => b.price - a.price);
      case 'newest': return [...items].reverse();
      case 'best': return [...items].sort((a, b) => (b.bestSeller ? 1 : 0) - (a.bestSeller ? 1 : 0));
      default: return items;
    }
  }, [categorySlug, filters, sort]);

  const heroData = categoryData || {
    name: 'The Collection',
    headline: 'The Collection.',
    subheadline: 'Discover our complete range of fine jewelry.',
    image: EternityCollection,
  };

  return (
    <PageLayout>
      <Helmet>
        <title>{heroData.name} | Viora</title>
        <meta name="description" content={heroData.subheadline || 'Discover Viora fine jewelry.'} />
      </Helmet>

      {/* Spacer for fixed nav */}
      <div className="pt-[140px] lg:pt-[160px]">
        <PageHero
          eyebrow="Viora"
          title={heroData.headline}
          subtitle={heroData.subheadline}
          image={heroData.image}
        />

        <FilterBar
          onFilterChange={setFilters}
          onSortChange={setSort}
        />

        <section className="py-16 md:py-24 px-4 lg:px-8">
          <div className="max-w-7xl mx-auto">
            {categoryProducts.length === 0 ? (
              <div className="text-center py-24">
                <p className="font-serif italic text-3xl text-espresso/40 mb-4">No pieces match your selection.</p>
                <p className="text-sm text-espresso/50">Try adjusting your filters.</p>
              </div>
            ) : (
              <>
                <p className="text-[10px] uppercase tracking-widest text-espresso/50 mb-8">
                  {categoryProducts.length} piece{categoryProducts.length !== 1 ? 's' : ''}
                </p>
                <ProductGrid products={categoryProducts} columns={3} />
              </>
            )}
          </div>
        </section>

        {categoryData?.description && (
          <section className="py-16 px-4 border-t border-espresso/10">
            <div className="max-w-3xl mx-auto text-center">
              <p className="font-serif italic text-xl md:text-2xl text-espresso/70 leading-relaxed">
                {categoryData.description}
              </p>
            </div>
          </section>
        )}

        <Testimonials />
        <Newsletter />
      </div>
    </PageLayout>
  );
};

export default CollectionPage;
