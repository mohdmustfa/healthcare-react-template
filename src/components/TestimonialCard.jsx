import React from 'react';
import { Star, Quote } from 'lucide-react';

export default function TestimonialCard({ name, location, rating, text, date }) {
  // Generate star icons array
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 !== 0;

  return (
    <div className="bg-bground border border-borderline p-6 rounded-2xl shadow-sm relative hover:shadow-md transition-shadow duration-300 flex flex-col justify-between h-full">
      {/* Quote watermark icon */}
      <div className="absolute top-6 right-6 text-primary/5 pointer-events-none">
        <Quote className="h-10 w-10 rotate-180" />
      </div>

      <div className="space-y-4">
        {/* Star Rating */}
        <div className="flex items-center gap-0.5" aria-label={`Patient rating: ${rating} out of 5 stars`}>
          {[...Array(5)].map((_, i) => {
            if (i < fullStars) {
              return <Star key={i} className="h-4.5 w-4.5 fill-amber-400 text-amber-400" />;
            }
            if (i === fullStars && hasHalfStar) {
              return (
                <div key={i} className="relative">
                  <Star className="h-4.5 w-4.5 text-gray-200" />
                  <div className="absolute top-0 left-0 w-1/2 overflow-hidden">
                    <Star className="h-4.5 w-4.5 fill-amber-400 text-amber-400" />
                  </div>
                </div>
              );
            }
            return <Star key={i} className="h-4.5 w-4.5 text-gray-200" />;
          })}
          <span className="text-xs font-bold text-dark/70 ml-1.5">{rating}</span>
        </div>

        {/* Review text */}
        <blockquote className="text-dark/80 text-sm leading-relaxed italic">
          "{text}"
        </blockquote>
      </div>

      {/* Reviewer Details */}
      <div className="mt-6 pt-4 border-t border-borderline/60 flex items-center justify-between gap-4">
        <div>
          <cite className="not-italic font-bold text-primary-dark text-sm block">
            {name}
          </cite>
          <span className="text-xs text-muted block mt-0.5">
            {location}
          </span>
        </div>
        <time className="text-[10px] uppercase font-bold tracking-wider text-muted shrink-0">
          {date}
        </time>
      </div>
    </div>
  );
}
