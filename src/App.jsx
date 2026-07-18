import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';

// Layout Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import MobileStickyBar from './components/MobileStickyBar';

// Page Components
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Reviews from './pages/Reviews';
import Contact from './pages/Contact';

// Scroll to top helper on route change
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <div className="flex flex-col min-h-screen bg-bground text-dark">
      {/* Scroll restore helper */}
      <ScrollToTop />

      {/* Global Navbar */}
      <Navbar />

      {/* Main Content Area */}
      <div className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/contact" element={<Contact />} />
          {/* Fallback route back to Home */}
          <Route path="*" element={<Home />} />
        </Routes>
      </div>

      {/* Global Footer with NAP */}
      <Footer />

      {/* Mobile Floating Sticky Action Bar */}
      <MobileStickyBar />
    </div>
  );
}
