import React from 'react';
import AnnouncementBar from '../layout/AnnouncementBar';
import Navbar from '../layout/Navbar';
import Footer from '../layout/Footer';
import { useScrollTop } from '../hooks/useScrollTop';

const PageLayout = ({ children }) => {
  useScrollTop();
  return (
    <>
      <AnnouncementBar />
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
};

export default PageLayout;
