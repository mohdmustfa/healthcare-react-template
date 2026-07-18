import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Phone, Menu, X, HeartPulse } from 'lucide-react';
import { CLINIC_INFO } from '../config';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Reviews', path: '/reviews' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <header className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-bground/90 backdrop-blur-md shadow-md py-3 border-b border-borderline' 
          : 'bg-bground py-4 border-b border-borderline/50'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo / Brand Name */}
            <Link 
              to="/" 
              className="flex items-center gap-2 group focus:outline-none focus:ring-2 focus:ring-primary rounded-lg p-1"
              aria-label="Dr. Neeraj Garg Home"
            >
              <div className="bg-primary/10 text-primary p-2 rounded-xl group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                <HeartPulse className="h-6 w-6" />
              </div>
              <div>
                <span className="font-bold text-lg md:text-xl text-primary-dark block leading-none">
                  {CLINIC_INFO.doctorName}
                </span>
                <span className="text-xs text-muted block font-medium mt-0.5 tracking-wide">
                  Skin, Hair & Nail Specialist
                </span>
              </div>
            </Link>

            {/* Desktop Nav Links */}
            <nav className="hidden md:flex items-center gap-6" aria-label="Main Navigation">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    `font-semibold text-sm transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary rounded-md px-2.5 py-1.5 ${
                      isActive
                        ? 'text-primary'
                        : 'text-dark/80 hover:text-primary'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </nav>

            {/* Desktop Call CTA */}
            <div className="hidden md:block">
              <a
                href={`tel:${CLINIC_INFO.phoneRaw}`}
                className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold py-2.5 px-5 rounded-full shadow-lg shadow-primary/20 hover:shadow-xl transition-all duration-300 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
              >
                <Phone className="h-4 w-4" />
                <span>Call {CLINIC_INFO.phone}</span>
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 text-dark hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary rounded-lg"
                aria-expanded={isOpen}
                aria-label="Toggle menu"
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-dark/20 backdrop-blur-sm md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className="fixed top-0 right-0 bottom-0 z-50 w-72 max-w-sm bg-bground shadow-2xl p-6 md:hidden animate-slide-in-right overflow-y-auto">
          <div className="flex items-center justify-between border-b border-borderline pb-4 mb-6">
            <span className="font-bold text-primary-dark">Navigation Menu</span>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 text-dark hover:text-primary focus:outline-none focus:ring-2 focus:ring-primary rounded-lg"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="flex flex-col gap-4" aria-label="Mobile Navigation">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `block font-semibold text-base py-2 border-b border-borderline/40 transition-colors duration-200 ${
                    isActive
                      ? 'text-primary pl-2 border-l-4 border-l-primary'
                      : 'text-dark/80 hover:text-primary'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
            
            <div className="mt-8 pt-4 border-t border-borderline flex flex-col gap-3">
              <p className="text-xs text-muted font-medium uppercase tracking-wider">Need Immediate Help?</p>
              <a
                href={`tel:${CLINIC_INFO.phoneRaw}`}
                className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold py-3 px-4 rounded-xl shadow-md transition-all duration-300 w-full"
              >
                <Phone className="h-4 w-4" />
                <span>Call Now</span>
              </a>
              <p className="text-xs text-center text-muted font-medium mt-2">{CLINIC_INFO.hospitalName}, Dehradun</p>
            </div>
          </nav>
        </div>
      )}
    </>
  );

}
