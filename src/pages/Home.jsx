import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MapPin, Calendar, Star, CheckCircle, Clock, ShieldCheck, ChevronRight } from 'lucide-react';
import { CLINIC_INFO, SERVICES, TESTIMONIALS } from '../config';
import SEO from '../components/SEO';
import ServiceCard from '../components/ServiceCard';
import TestimonialCard from '../components/TestimonialCard';
import MapEmbed from '../components/MapEmbed';

export default function Home() {
  const whatsappUrl = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(CLINIC_INFO.whatsappMessage)}`;

  // Show first 4 services on home page
  const featuredServices = SERVICES.slice(0, 4);
  // Show first 3 reviews
  const featuredReviews = TESTIMONIALS.slice(0, 3);

  return (
    <>
      <SEO 
        title="Dr. Neeraj Garg | Best Dermatologist & Skin Specialist in Dehradun" 
        description={`Consult Dr. Neeraj Garg (MBBS, MD) at Maheshwari Hospital, Inder Road, Dalanwala, Dehradun. Specializing in Skin, Hair, Nails, and STDs. Rating 4.8. Open 7 days. Call ${CLINIC_INFO.phone}.`}
        canonicalPath="/"
      />

      <main>
        {/* HERO SECTION */}
        <section className="bg-gradient-to-br from-secondary via-secondary/40 to-bground pt-12 pb-20 md:py-24 border-b border-borderline/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Hero Left Content */}
              <div className="lg:col-span-7 space-y-6 text-left">
                {/* Rating Badge */}
                <div className="inline-flex items-center gap-1.5 bg-bground border border-borderline py-1.5 px-3.5 rounded-full shadow-sm">
                  <div className="flex items-center gap-0.5 text-amber-400">
                    <Star className="h-4 w-4 fill-amber-400" />
                  </div>
                  <span className="text-xs font-bold text-dark">
                    {CLINIC_INFO.rating} Rating ({CLINIC_INFO.reviewCount}+ Google Reviews)
                  </span>
                </div>

                {/* Main Heading */}
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-primary-dark tracking-tight leading-tight">
                  Expert Skin, Hair & Nail Care in <span className="text-primary">Dehradun</span>
                </h1>

                {/* Subtitle / Tagline */}
                <p className="text-lg md:text-xl font-bold text-primary-light">
                  {CLINIC_INFO.doctorName} <span className="text-dark/50 font-normal">({CLINIC_INFO.credentials})</span>
                </p>
                <p className="text-muted text-base md:text-lg leading-relaxed max-w-2xl">
                  Dr. Garg is a leading clinical dermatologist and STD specialist at Maheshwari Hospital. 
                  Providing advanced treatments with compassion, confidentiality, and over 15 years of medical expertise.
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 pt-3">
                  <a
                    href={`tel:${CLINIC_INFO.phoneRaw}`}
                    className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold py-3.5 px-7 rounded-xl shadow-lg shadow-primary/25 hover:shadow-xl transition-all duration-300 text-base focus:ring-2 focus:ring-primary focus:ring-offset-2"
                  >
                    <Phone className="h-5 w-5" />
                    <span>Call Now: {CLINIC_INFO.phone}</span>
                  </a>
                  <a
                    href={CLINIC_INFO.mapDirectionUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-white hover:bg-secondary border border-borderline text-primary-dark font-bold py-3.5 px-7 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 text-base"
                  >
                    <MapPin className="h-5 w-5 text-primary" />
                    <span>Get Directions</span>
                  </a>
                </div>

                {/* Bullet Highlights */}
                <div className="grid grid-cols-2 gap-3 pt-6 border-t border-borderline/60">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-accent shrink-0" />
                    <span className="text-sm font-semibold text-dark/95">Open All 7 Days</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-accent shrink-0" />
                    <span className="text-sm font-semibold text-dark/95">100% Confidential STD Care</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-accent shrink-0" />
                    <span className="text-sm font-semibold text-dark/95">Maheshwari Hospital Location</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-accent shrink-0" />
                    <span className="text-sm font-semibold text-dark/95">FDA Approved Protocols</span>
                  </div>
                </div>
              </div>

              {/* Hero Right Graphic Placeholder */}
              <div className="lg:col-span-5 relative mt-6 lg:mt-0 flex justify-center">
                <div className="relative w-full max-w-md aspect-[4/5] bg-gradient-to-br from-primary/10 to-accent/15 rounded-[1.5rem] border border-borderline shadow-xl overflow-hidden flex flex-col justify-end p-8">
                  {/* Backdrop blur box overlay */}
                  <div className="absolute inset-0 bg-primary/5 hover:opacity-0 transition-opacity duration-300" />
                  
                  {/* Placeholder Content */}
                  <div className="bg-bground/90 backdrop-blur-md p-6 rounded-2xl border border-borderline/80 shadow-lg text-left relative z-10">
                    <span className="text-xs font-bold text-primary uppercase tracking-widest block mb-1">Dermatologist in Dehradun</span>
                    <span className="font-extrabold text-lg text-primary-dark block">{CLINIC_INFO.doctorName}</span>
                    <span className="text-xs text-muted block mb-3">{CLINIC_INFO.credentials} | Skin & Hair Specialist</span>
                    <div className="flex items-center gap-2 pt-2 border-t border-borderline text-[11px] font-bold text-dark/80">
                      <Clock className="h-3.5 w-3.5 text-accent" />
                      <span>Open: 10:00 AM – 8:30 PM</span>
                    </div>
                  </div>

                  {/* Absolute Badge */}
                  <div className="absolute top-6 right-6 bg-accent text-white p-3.5 rounded-2xl shadow-lg font-bold text-center leading-tight">
                    <span className="block text-2xl">15+</span>
                    <span className="block text-[9px] uppercase tracking-wider">Years Exp</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* TRUST BAR */}
        <section className="bg-white border-b border-borderline py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center divide-y md:divide-y-0 md:divide-x divide-borderline">
              <div className="pt-4 md:pt-0">
                <span className="block text-3xl md:text-4xl font-extrabold text-primary">15+</span>
                <span className="block text-xs font-bold uppercase tracking-wider text-muted mt-1">Years Clinical Experience</span>
              </div>
              <div className="pt-4 md:pt-0">
                <span className="block text-3xl md:text-4xl font-extrabold text-primary">15,000+</span>
                <span className="block text-xs font-bold uppercase tracking-wider text-muted mt-1">Happy Patients Treated</span>
              </div>
              <div className="pt-4 md:pt-0">
                <span className="block text-3xl md:text-4xl font-extrabold text-primary">4.8★</span>
                <span className="block text-xs font-bold uppercase tracking-wider text-muted mt-1">Google Rating (340+ Reviews)</span>
              </div>
              <div className="pt-4 md:pt-0 font-bold">
                <span className="block text-2xl md:text-3xl font-extrabold text-accent">Open 7 Days</span>
                <span className="block text-xs font-bold uppercase tracking-wider text-muted mt-1">Sat - Fri, 10am - 8:30pm</span>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES PREVIEW */}
        <section className="py-16 bg-secondary/30 bg-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="md:flex flex-col md:flex-row md:items-end justify-between mb-12">
              <div className="text-left space-y-2">
                <span className="text-sm font-bold text-primary uppercase tracking-widest block">Clinical Specialties</span>
                <h2 className="text-3xl md:text-4xl font-extrabold text-primary-dark tracking-tight">
                  Skin, Hair, Nail & STD Services
                </h2>
                <p className="text-muted max-w-2xl text-sm leading-relaxed">
                  We provide expert treatment for a wide range of dermatological disorders and aesthetic concerns.
                </p>
              </div>
              <Link
                to="/services"
                className="inline-flex items-center gap-1 bg-white hover:bg-primary hover:text-white text-primary border border-primary font-bold py-2.5 px-5 rounded-xl transition-all duration-300 mt-4 md:mt-0 text-sm"
              >
                <span>View All Services</span>
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredServices.map((service) => (
                <ServiceCard key={service.id} {...service} isPreview={true} />
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT PREVIEW */}
        <section className="py-16 bg-white border-b border-borderline">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Doctor Photo Placeholder */}
              <div className="lg:col-span-5 flex justify-center">
                <div className="w-full max-w-md aspect-square bg-gradient-to-tr from-secondary to-primary/10 rounded-3xl border border-borderline flex items-center justify-center p-8 relative overflow-hidden shadow-inner">
                  <div className="text-center space-y-3 z-10">
                    <div className="bg-primary/10 text-primary p-4 rounded-full w-fit mx-auto">
                      <ShieldCheck className="h-10 w-10" />
                    </div>
                    <span className="font-extrabold text-primary-dark block text-lg">[REPLACE WITH PHOTO]</span>
                    <span className="text-xs text-muted block max-w-xs mx-auto">Dr. Neeraj Garg (Skin, Hair, Nail & STD Specialist)</span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 bg-primary text-white py-2 px-4 rounded-xl text-xs text-center font-semibold">
                    MBBS, MD - Dermatologist
                  </div>
                </div>
              </div>

              {/* Doctor Details */}
              <div className="lg:col-span-7 space-y-6 text-left">
                <span className="text-sm font-bold text-primary uppercase tracking-widest block">Meet the Specialist</span>
                <h2 className="text-3xl md:text-4xl font-extrabold text-primary-dark tracking-tight">
                  Dr. Neeraj Garg (MBBS, MD)
                </h2>
                <h3 className="font-bold text-primary-light text-base md:text-lg">
                  Senior Consultant Dermatologist & Venereologist at Maheshwari Hospital Dehradun
                </h3>
                
                <p className="text-muted leading-relaxed text-sm md:text-base">
                  Dr. Neeraj Garg is a highly regarded skin, hair, and STD doctor in Dehradun, Uttarakhand. 
                  With MD qualifications in Dermatology and years of clinical practice, he specializes in treating 
                  infectious skin conditions, severe hair disorders, complicated nail issues, and sexually transmitted infections (STDs).
                </p>

                <p className="text-muted leading-relaxed text-sm">
                  Dr. Garg conducts thorough clinical evaluations to diagnose the root cause of conditions and prescribes 
                  evidence-based treatments, ensuring patients receive optimal medical care without diagnostic delay.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 pt-2">
                  <Link
                    to="/about"
                    className="inline-flex items-center justify-center bg-primary hover:bg-primary-dark text-white font-bold py-3 px-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 text-sm"
                  >
                    Read Detailed Profile
                  </Link>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-xl shadow-md transition-all duration-300 text-sm"
                  >
                    Book Appointment on WhatsApp
                  </a>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* TESTIMONIALS PREVIEW */}
        <section className="py-16 bg-secondary/30 bg-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="md:flex flex-col md:flex-row md:items-end justify-between mb-12">
              <div className="text-left space-y-2">
                <span className="text-sm font-bold text-primary uppercase tracking-widest block">Patient Stories</span>
                <h2 className="text-3xl md:text-4xl font-extrabold text-primary-dark tracking-tight">
                  Patient Reviews & Feedbacks
                </h2>
                <p className="text-muted max-w-2xl text-sm leading-relaxed">
                  Real feedback from local patients treated at Maheshwari Hospital Inder Road.
                </p>
              </div>
              <Link
                to="/reviews"
                className="inline-flex items-center gap-1 bg-white hover:bg-primary hover:text-white text-primary border border-primary font-bold py-2.5 px-5 rounded-xl transition-all duration-300 mt-4 md:mt-0 text-sm"
              >
                <span>Read All Reviews</span>
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featuredReviews.map((review) => (
                <TestimonialCard key={review.id} {...review} />
              ))}
            </div>
          </div>
        </section>

        {/* MAP & CLINIC HOURS */}
        <section className="py-16 bg-white border-b border-borderline">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
              
              {/* Text and Hours */}
              <div className="lg:col-span-5 flex flex-col justify-between text-left">
                <div className="space-y-4">
                  <span className="text-sm font-bold text-primary uppercase tracking-widest block">Visit the Clinic</span>
                  <h2 className="text-3xl font-extrabold text-primary-dark tracking-tight">
                    Hours & Location
                  </h2>
                  <p className="text-muted text-sm leading-relaxed">
                    Located in <span className="font-semibold text-dark">{CLINIC_INFO.hospitalName}</span> on Inder Road, Dalanwala, Dehradun. 
                    The hospital offers ready parking space and diagnostic support.
                  </p>
                  
                  <div className="border border-borderline rounded-2xl overflow-hidden shadow-sm mt-6">
                    <div className="bg-primary/5 p-4 border-b border-borderline">
                      <span className="font-bold text-sm text-primary-dark flex items-center gap-2">
                        <Clock className="h-4 w-4 text-primary" />
                        <span>Clinic Consultation Timings</span>
                      </span>
                    </div>
                    <div className="p-4 bg-white space-y-3 divide-y divide-borderline/40 text-sm">
                      <div className="flex justify-between items-center py-1">
                        <span className="font-semibold text-dark">Saturday – Friday</span>
                        <span className="text-primary font-bold">10:00 AM – 08:30 PM</span>
                      </div>
                      <div className="flex justify-between items-center pt-2">
                        <span className="font-semibold text-dark">Consultation Days</span>
                        <span className="text-accent font-bold">Open All 7 Days</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-6 space-y-3">
                  <p className="text-xs text-muted">
                    * Please phone or WhatsApp before visiting to confirm active queue status.
                  </p>
                  <a
                    href={`tel:${CLINIC_INFO.phoneRaw}`}
                    className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold py-3 px-6 rounded-xl shadow-md w-full justify-center transition-all duration-300 text-sm"
                  >
                    <Phone className="h-4 w-4" />
                    <span>Call to Check Doctor's Availability</span>
                  </a>
                </div>
              </div>

              {/* Map Embed */}
              <div className="lg:col-span-7 min-h-[350px] flex">
                <MapEmbed height="100%" />
              </div>

            </div>
          </div>
        </section>

        {/* FINAL CALL TO ACTION (CTA) */}
        <section className="py-16 bg-gradient-to-br from-primary-dark to-primary text-white text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-primary/10 pointer-events-none" />
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">
              Looking for a Trusted Dermatologist in Dehradun?
            </h2>
            <p className="text-white/80 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
              Dr. Neeraj Garg is available all 7 days for consultations at Maheshwari Hospital, Inder Road, Dalanwala. 
              Get ethical skin, hair, and STD diagnoses today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <a
                href={`tel:${CLINIC_INFO.phoneRaw}`}
                className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent/90 text-white font-bold py-3.5 px-8 rounded-xl shadow-lg transition-all duration-300 text-sm"
              >
                <Phone className="h-5 w-5" />
                <span>Call Clinic: {CLINIC_INFO.phone}</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold py-3.5 px-8 rounded-xl shadow-lg transition-all duration-300 text-sm"
              >
                <span>Book via WhatsApp</span>
              </a>
            </div>
            <div className="text-xs text-white/60 pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5 text-accent" /> {CLINIC_INFO.hospitalName}, Dehradun</span>
              <span className="hidden sm:inline">|</span>
              <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5 text-accent" /> Hours: 10:00 AM – 8:30 PM (Daily)</span>
            </div>
          </div>
        </section>

      </main>
    </>
  );
}
