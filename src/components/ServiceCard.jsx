import React from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { CLINIC_INFO } from '../config';

export default function ServiceCard({ id, title, icon, shortDesc, fullDesc, whatsappQuery, isPreview = false }) {
  // Dynamically load the icon
  const IconComponent = Icons[icon] || Icons.Sparkles;
  const whatsappUrl = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(whatsappQuery || CLINIC_INFO.whatsappMessage)}`;

  return (
    <article className="bg-bground hover:bg-secondary/20 border border-borderline rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between h-full group focus-within:ring-2 focus-within:ring-primary">
      <div>
        {/* Card Header Icon */}
        <div className="bg-primary/5 text-primary group-hover:bg-primary group-hover:text-white p-3.5 rounded-2xl w-fit transition-all duration-300 mb-5">
          <IconComponent className="h-6 w-6" aria-hidden="true" />
        </div>

        {/* Card Title */}
        <h3 className="text-xl font-bold text-primary-dark mb-3 tracking-tight group-hover:text-primary transition-colors duration-200">
          {title}
        </h3>

        {/* Card Description */}
        <p className="text-muted text-sm leading-relaxed mb-6">
          {isPreview ? shortDesc : fullDesc}
        </p>
      </div>

      {/* Card CTA Actions */}
      <div className="flex items-center gap-3 mt-auto pt-2">
        {isPreview ? (
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-primary group-hover:text-primary-dark font-bold text-sm focus:outline-none"
            aria-label={`Read more about our ${title} service`}
          >
            <span>Learn More</span>
            <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        ) : (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-primary/10 hover:bg-primary text-primary hover:text-white font-bold py-2 px-4 rounded-xl text-sm transition-all duration-200 focus:outline-none"
            aria-label={`Inquire about ${title} on WhatsApp`}
          >
            <MessageCircle className="h-4 w-4" />
            <span>Inquire via WhatsApp</span>
          </a>
        )}
      </div>
    </article>
  );
}
