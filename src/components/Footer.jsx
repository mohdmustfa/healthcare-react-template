import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MapPin, Clock, ShieldCheck, HeartPulse } from 'lucide-react';
import { CLINIC_INFO } from '../config';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#041e47] text-white pt-12 pb-24 md:pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          
          {/* Column 1: NAP (Name, Address, Phone) */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <HeartPulse className="h-6 w-6 text-accent" />
              <span className="font-bold text-xl tracking-tight">{CLINIC_INFO.doctorName}</span>
            </div>
            <p className="text-sm text-white/70 font-medium">
              {CLINIC_INFO.specialty} ({CLINIC_INFO.credentials})
            </p>
            <div className="pt-2 space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                <span className="text-sm text-white/80 leading-relaxed">
                  {CLINIC_INFO.address}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-accent shrink-0" />
                <a 
                  href={`tel:${CLINIC_INFO.phoneRaw}`} 
                  className="text-sm font-bold text-accent hover:underline hover:text-white transition-colors duration-200"
                >
                  {CLINIC_INFO.phone}
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold border-l-4 border-accent pl-3">Quick Navigation</h3>
            <ul className="grid grid-cols-2 gap-2 text-sm text-white/80">
              <li>
                <Link to="/" className="hover:text-accent transition-colors duration-200 block py-1">Home</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-accent transition-colors duration-200 block py-1">About Doctor</Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-accent transition-colors duration-200 block py-1">Services</Link>
              </li>
              <li>
                <Link to="/reviews" className="hover:text-accent transition-colors duration-200 block py-1">Reviews</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-accent transition-colors duration-200 block py-1">Contact Us</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Hours & Trust */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold border-l-4 border-accent pl-3">Clinic Timings</h3>
            <div className="space-y-3 text-sm text-white/80">
              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-accent">Open All 7 Days</p>
                  <p className="text-white/90 mt-0.5">Saturday – Friday</p>
                  <p className="text-white/70">10:00 AM – 08:30 PM</p>
                </div>
              </div>
              <div className="flex items-start gap-3 pt-2 bg-white/5 rounded-xl p-3 border border-white/10">
                <ShieldCheck className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                <p className="text-xs text-white/70 leading-relaxed">
                  Located in <span className="text-white font-medium">{CLINIC_INFO.hospitalName}</span>, Dalanwala, Dehradun. Proudly serving patients across Uttarakhand with professional, ethical skin care.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-center gap-4 text-xs text-white/50 text-center">
          <p>&copy; {currentYear} {CLINIC_INFO.doctorName}. All rights reserved.</p>
          
        </div>
      </div>
    </footer>
  );
}
