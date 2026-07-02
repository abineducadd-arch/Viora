import React from 'react';
import { Helmet } from 'react-helmet';
import AnnouncementBar from '../layout/AnnouncementBar';
import Navbar from '../layout/Navbar';
import Footer from '../layout/Footer';

// Sections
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
    <>
      <Helmet>
        <title>Maison D'Or | Fine Jewelry</title>
        <meta name="description" content="Discover Maison D'Or's collection of fine jewelry, bespoke designs, and ethically sourced gemstones." />
      </Helmet>
      
      <AnnouncementBar />
      <Navbar />
      
      <main>
        <Hero />
        <BrandLogos />
        <CollectionCategories />
        <FeaturedProducts />
        <SignatureCollection />
        <StackBuilder />
        <GemstoneCollection />
        <BespokeProcess />
        <LuxuryEditorial />
        <MagazineJournal />
        <Testimonials />
        <InstagramGallery />
        <FAQ />
        <Newsletter />
      </main>

      <Footer />
    </>
  );
};

export default Home;
