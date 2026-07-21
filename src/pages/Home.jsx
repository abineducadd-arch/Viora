import React from 'react';
import { Helmet } from 'react-helmet';
import PageLayout from '../components/PageLayout';

// Sections (all untouched)
import Hero from '../sections/Hero';
import BrandLogos from '../sections/BrandLogos';
import CollectionCategories from '../sections/CollectionCategories';
import FeaturedProducts from '../sections/FeaturedProducts';
import SignatureCollection from '../sections/SignatureCollection';
import StackBuilder from '../sections/StackBuilder';
import GemstoneCollection from '../sections/GemstoneCollection';
import BespokeProcess from '../sections/BespokeProcess';
import LuxuryEditorial from '../sections/LuxuryEditorial';
import MagazineJournal from '../sections/MagazineJournal';
import Testimonials from '../sections/Testimonials';
import InstagramGallery from '../sections/InstagramGallery';
import FAQ from '../sections/FAQ';
import Newsletter from '../sections/Newsletter';

const Home = () => {
  return (
    <PageLayout>
      <Helmet>
        <title>Viora | Fine Jewelry</title>
        <meta name="description" content="Discover Viora's collection of fine jewelry, bespoke designs, and ethically sourced gemstones." />
      </Helmet>

      <Hero />
      <BrandLogos />
      <CollectionCategories />
      <FeaturedProducts />
      <SignatureCollection />
      <GemstoneCollection />
      <StackBuilder />
      
      <BespokeProcess />
      <LuxuryEditorial />
      <MagazineJournal />
      <Testimonials />
      <InstagramGallery />
      <FAQ />
      <Newsletter />
    </PageLayout>
  );
};

export default Home;
