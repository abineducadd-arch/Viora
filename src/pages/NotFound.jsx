import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import PageLayout from '../components/PageLayout';

const NotFound = () => {
  return (
    <PageLayout>
      <Helmet><title>404 Not Found | Viora</title></Helmet>
      <div className="pt-[140px] lg:pt-[160px] min-h-screen bg-ivory flex flex-col items-center justify-center text-center px-4 py-24">
        <p className="text-[10px] uppercase tracking-[0.3em] text-gold font-semibold mb-6">404</p>
        <h1 className="font-serif text-6xl md:text-8xl font-light text-espresso mb-6 leading-none">
          Page Not Found
        </h1>
        <p className="text-espresso/60 text-sm md:text-base max-w-md leading-relaxed font-sans mb-12">
          The page you're looking for doesn't exist, or it may have been moved. Let us guide you back.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            to="/"
            className="bg-espresso text-ivory px-10 py-4 text-xs uppercase tracking-widest font-semibold hover:bg-gold transition-colors"
          >
            Return Home
          </Link>
          <Link
            to="/eternity"
            className="border border-espresso/20 text-espresso px-10 py-4 text-xs uppercase tracking-widest font-semibold hover:border-espresso transition-colors"
          >
            Explore Collection
          </Link>
        </div>
      </div>
    </PageLayout>
  );
};

export default NotFound;
