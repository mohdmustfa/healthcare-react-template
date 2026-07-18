import React from 'react';
import { Calendar, Award, ShieldAlert, BookOpen, GraduationCap, MapPin, HeartPulse } from 'lucide-react';
import { CLINIC_INFO } from '../config';
import SEO from '../components/SEO';

export default function About() {
  const whatsappUrl = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(CLINIC_INFO.whatsappMessage)}`;

  return (
    <>
      <SEO 
        title="Dr. Neeraj Garg (MBBS, MD) - Dermatologist Biography" 
        description="Learn more about Dr. Neeraj Garg, a leading dermatologist, skin specialist, and venereologist in Dehradun. MD qualified skin specialist at Maheshwari Hospital."
        canonicalPath="/about"
      />

      <main className="bg-secondary/10 py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-sm font-bold text-primary uppercase tracking-widest block">About the Doctor</span>
            <h1 className="text-3xl md:text-5xl font-extrabold text-primary-dark tracking-tight">
              Dr. Neeraj Garg (MBBS, MD)
            </h1>
            <p className="text-muted text-base md:text-lg">
              Skin, Hair, Nail & Sexually Transmitted Diseases (STD) Specialist practicing at Maheshwari Hospital, Dehradun.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* Left Column: Picture Placeholder & Summary details */}
            <div className="lg:col-span-4 space-y-6">
              {/* Photo placeholder */}
              <div className="w-full aspect-[4/5] bg-gradient-to-tr from-secondary to-primary/10 rounded-3xl border border-borderline flex items-center justify-center p-8 relative overflow-hidden shadow-inner">
                <div className="text-center space-y-3 z-10">
                  <div className="bg-primary/10 text-primary p-4 rounded-full w-fit mx-auto">
                    <HeartPulse className="h-10 w-10" />
                  </div>
                  <span className="font-extrabold text-primary-dark block text-lg">[REPLACE WITH PHOTO]</span>
                  <span className="text-xs text-muted block max-w-xs mx-auto">Dr. Neeraj Garg (MBBS, MD)</span>
                </div>
                <div className="absolute bottom-4 left-4 right-4 bg-primary text-white py-2.5 px-4 rounded-xl text-xs text-center font-bold">
                  MBBS, MD (Dermatology & Venereology)
                </div>
              </div>

              {/* Doctor Details Card */}
              <div className="bg-bground border border-borderline rounded-2xl p-6 shadow-sm space-y-4 text-left">
                <h3 className="font-bold text-primary-dark border-b border-borderline pb-3">Quick Facts</h3>
                <ul className="space-y-3 text-sm text-dark/95">
                  <li className="flex items-start gap-2.5">
                    <GraduationCap className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold block">Qualifications</span>
                      <span className="text-muted block text-xs">MBBS, MD (Skin & STD)</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Award className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold block">Specialty</span>
                      <span className="text-muted block text-xs">Dermatology, Trichology & Venereology</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Calendar className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold block">Experience</span>
                      <span className="text-muted block text-xs">15+ Years Clinical Experience</span>
                    </div>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold block">Clinic Location</span>
                      <span className="text-muted block text-xs">Maheshwari Hospital, Dalanwala, Dehradun</span>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            {/* Right Column: Bio details, Qualifications & Specialization list */}
            <div className="lg:col-span-8 space-y-8 text-left">
              
              {/* Profile Bio */}
              <section className="bg-bground border border-borderline rounded-2xl p-6 md:p-8 shadow-sm space-y-4">
                <h2 className="text-2xl font-bold text-primary-dark">Biography & Clinical Philosophy</h2>
                <p className="text-muted leading-relaxed text-sm md:text-base">
                  Dr. Neeraj Garg is a dedicated and highly trained skin doctor and dermatologist offering specialized consultation in Dalanwala, Dehradun. 
                  He is known for his thorough diagnostics, ethical prescribing, and patient-first approach. 
                  He does not encourage unnecessary cosmetic procedures and works to identify the clinical root cause of disorders.
                </p>
                <p className="text-muted leading-relaxed text-sm">
                  With deep training in general skin diseases, hair loss, nail dystrophy, and sexually transmitted infections, 
                  Dr. Garg represents a reliable medical authority in Dehradun. He manages patients at Maheshwari Hospital, 
                  where he has access to high-grade diagnostic and support services.
                </p>
              </section>

              {/* Specialization Details */}
              <section className="bg-bground border border-borderline rounded-2xl p-6 md:p-8 shadow-sm space-y-6">
                <h2 className="text-2xl font-bold text-primary-dark">Areas of Specialty Care</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* General Skin Care */}
                  <div className="space-y-2">
                    <h3 className="font-bold text-primary text-base flex items-center gap-2">
                      <BookOpen className="h-4.5 w-4.5 text-accent" />
                      <span>General Dermatology</span>
                    </h3>
                    <p className="text-muted text-xs leading-relaxed">
                      Diagnosis and medical treatment of eczema, psoriasis, vitiligo, skin infections, urticaria, allergies, and pediatric dermatosis.
                    </p>
                  </div>

                  {/* Trichology */}
                  <div className="space-y-2">
                    <h3 className="font-bold text-primary text-base flex items-center gap-2">
                      <BookOpen className="h-4.5 w-4.5 text-accent" />
                      <span>Hair & Scalp Disorders</span>
                    </h3>
                    <p className="text-muted text-xs leading-relaxed">
                      Treatments for clinical hair loss (alopecia), scalp dandruff, dry/itchy scalp issues, and seborrheic dermatitis.
                    </p>
                  </div>

                  {/* Nail Treatment */}
                  <div className="space-y-2">
                    <h3 className="font-bold text-primary text-base flex items-center gap-2">
                      <BookOpen className="h-4.5 w-4.5 text-accent" />
                      <span>Nail Care (Onychology)</span>
                    </h3>
                    <p className="text-muted text-xs leading-relaxed">
                      Expert treatment of fungal nail infections, bacterial nail fold infections, ingrown toenails, and systemic nail changes.
                    </p>
                  </div>

                  {/* STD / STI Care */}
                  <div className="space-y-2">
                    <h3 className="font-bold text-primary text-base flex items-center gap-2">
                      <ShieldAlert className="h-4.5 w-4.5 text-accent" />
                      <span>Confidential STI / STD Care</span>
                    </h3>
                    <p className="text-muted text-xs leading-relaxed">
                      Private diagnosis and clinical management of urethral discharge, syphilis, herpes, genital warts, and other STDs/STIs.
                    </p>
                  </div>

                </div>
              </section>

              {/* Affiliations / Clinic details */}
              <section className="bg-bground border border-borderline rounded-2xl p-6 md:p-8 shadow-sm space-y-4">
                <h2 className="text-2xl font-bold text-primary-dark">Clinic Location & Amenities</h2>
                <p className="text-muted leading-relaxed text-sm">
                  Dr. Garg consults at **Maheshwari Hospital**, a reputable local health facility in Dehradun. 
                  The hospital maintains clean clinical guidelines and is located near Sharda Hospital. 
                  It provides adjacent pharmacy counters, clinical labs, and emergency diagnostic aids.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 pt-3">
                  <a
                    href={`tel:${CLINIC_INFO.phoneRaw}`}
                    className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold py-3 px-6 rounded-xl shadow-md transition-all duration-300 text-sm"
                  >
                    Call Clinic
                  </a>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-xl shadow-md transition-all duration-300 text-sm"
                  >
                    Chat on WhatsApp
                  </a>
                </div>
              </section>

            </div>

          </div>

        </div>
      </main>
    </>
  );
}
