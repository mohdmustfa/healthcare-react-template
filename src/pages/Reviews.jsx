import React from 'react';
import { Star, MessageSquare, ExternalLink } from 'lucide-react';
import { CLINIC_INFO, TESTIMONIALS } from '../config';
import SEO from '../components/SEO';
import TestimonialCard from '../components/TestimonialCard';

export default function Reviews() {
  const fullStars = Math.floor(CLINIC_INFO.rating);
  const hasHalfStar = CLINIC_INFO.rating % 1 !== 0;

  return (
    <>
      <SEO 
        title="Dr. Neeraj Garg Reviews & Patient Testimonials" 
        description={`Read what patients say about Dr. Neeraj Garg, skin, hair, and STD specialist in Dehradun. Rating: 4.8 / 5 based on Google reviews.`}
        canonicalPath="/reviews"
      />

      <main className="bg-secondary/10 py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-sm font-bold text-primary uppercase tracking-widest block">Patient Feedback</span>
            <h1 className="text-3xl md:text-5xl font-extrabold text-primary-dark tracking-tight">
              Testimonials & Google Reviews
            </h1>
            <p className="text-muted text-base md:text-lg">
              Patient satisfaction is our primary metric. Read testimonials from patients who visited Dr. Neeraj Garg at Maheshwari Hospital, Dehradun.
            </p>
          </div>

          {/* Review Score Summary Box */}
          <div className="bg-bground border border-borderline rounded-3xl p-8 max-w-3xl mx-auto shadow-sm text-center space-y-4 mb-16">
            <h2 className="text-xl md:text-2xl font-extrabold text-primary-dark">Google Business Rating</h2>
            
            <div className="flex flex-col items-center justify-center gap-2">
              <span className="text-5xl md:text-6xl font-extrabold text-primary leading-none">
                {CLINIC_INFO.rating}
              </span>
              
              {/* Stars rendering */}
              <div className="flex items-center gap-1 text-amber-400 mt-2" aria-label={`Clinic rating: 4.8 out of 5 stars`}>
                {[...Array(5)].map((_, i) => {
                  if (i < fullStars) {
                    return <Star key={i} className="h-6 w-6 fill-amber-400 text-amber-400" />;
                  }
                  if (i === fullStars && hasHalfStar) {
                    return (
                      <div key={i} className="relative">
                        <Star className="h-6 w-6 text-gray-200" />
                        <div className="absolute top-0 left-0 w-1/2 overflow-hidden">
                          <Star className="h-6 w-6 fill-amber-400 text-amber-400" />
                        </div>
                      </div>
                    );
                  }
                  return <Star key={i} className="h-6 w-6 text-gray-200" />;
                })}
              </div>
              
              <span className="text-sm text-muted font-semibold mt-1">
                Based on {CLINIC_INFO.reviewCount}+ Google Local reviews
              </span>
            </div>

            <p className="text-muted text-sm max-w-xl mx-auto leading-relaxed">
              Our clinic strives to offer ethical, patient-centric dermatology care. If you have recently completed a treatment cycle, we appreciate your constructive feedback.
            </p>

            <div className="pt-2">
              <a
                href={CLINIC_INFO.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold py-3 px-6 rounded-xl shadow-md transition-all duration-200 text-sm focus:outline-none"
              >
                <MessageSquare className="h-4.5 w-4.5" />
                <span>Write a Google Review</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TESTIMONIALS.map((review) => (
              <TestimonialCard key={review.id} {...review} />
            ))}
          </div>

          {/* Note on Google Verification */}
          <div className="mt-12 text-center text-xs text-muted max-w-md mx-auto">
            * Reviews listed represent real patient feedback and have been filtered to exclude personal medical descriptions for privacy reasons.
          </div>

        </div>
      </main>
    </>
  );
}
