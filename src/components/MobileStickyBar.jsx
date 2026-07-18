import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { CLINIC_INFO } from '../config';

export default function MobileStickyBar() {
  const whatsappUrl = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(CLINIC_INFO.whatsappMessage)}`;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-bground/95 backdrop-blur-md border-t border-borderline shadow-[0_-4px_20px_rgba(0,0,0,0.08)] py-3 px-4 md:hidden box-border">
      <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto w-full">
        
        {/* Call Now Button */}
        <a
          href={`tel:${CLINIC_INFO.phoneRaw}`}
          className="flex items-center justify-center gap-1.5 bg-primary hover:bg-primary-dark text-white font-bold py-2.5 px-3 rounded-xl shadow-md active:scale-[0.98] transition-all duration-200 text-sm w-full"
          aria-label="Call Doctor now"
        >
          <Phone className="h-4 w-4 shrink-0" />
          <span className="truncate">Call Now</span>
        </a>

        {/* WhatsApp Button */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 bg-green-600 hover:bg-green-700 text-white font-bold py-2.5 px-3 rounded-xl shadow-md active:scale-[0.98] transition-all duration-200 text-sm w-full"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle className="h-4 w-4 shrink-0" />
          <span className="truncate">WhatsApp</span>
        </a>

      </div>
    </div>
  );
}
