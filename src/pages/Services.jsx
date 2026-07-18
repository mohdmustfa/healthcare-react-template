import React from 'react';
import { SERVICES, CLINIC_INFO } from '../config';
import SEO from '../components/SEO';
import ServiceCard from '../components/ServiceCard';
import { MessageSquare, Phone } from 'lucide-react';

export default function Services() {
  const whatsappGeneralUrl = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(CLINIC_INFO.whatsappMessage)}`;

  return (
    <>
      <SEO 
        title="Dermatology Services & Treatments in Dehradun" 
        description="Comprehensive skin, hair, nail, and STD treatments by Dr. Neeraj Garg at Maheshwari Hospital, Dalanwala. Open all 7 days. Inquire via WhatsApp."
        canonicalPath="/services"
      />

      <main className="bg-secondary/10 py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-sm font-bold text-primary uppercase tracking-widest block">Our Clinical Services</span>
            <h1 className="text-3xl md:text-5xl font-extrabold text-primary-dark tracking-tight">
              Skin, Hair, Nail & STD Treatments
            </h1>
            <p className="text-muted text-base md:text-lg">
              We offer evidence-based diagnostics and advanced therapeutics. Each treatment is tailored to the individual patient's skin and medical background.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {SERVICES.map((service) => (
              <ServiceCard 
                key={service.id} 
                {...service} 
                isPreview={false} 
              />
            ))}
          </div>

          {/* Bottom Info Banner */}
          <div className="mt-16 bg-gradient-to-r from-primary-dark to-primary text-white rounded-3xl p-8 md:p-12 shadow-xl flex flex-col lg:flex-row items-center justify-between gap-8 text-left relative overflow-hidden">
            <div className="absolute inset-0 bg-primary/10 pointer-events-none" />
            
            <div className="space-y-3 max-w-2xl relative z-10">
              <h2 className="text-2xl font-bold tracking-tight">Need a Personalized Consultation?</h2>
              <p className="text-white/80 text-sm leading-relaxed">
                If you have a skin symptom or cosmetic concern not detailed in our service list, please call or send a picture inquiry on WhatsApp. All patient records and consultation details are kept completely private.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 shrink-0 relative z-10">
              <a
                href={`tel:${CLINIC_INFO.phoneRaw}`}
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-secondary text-primary-dark font-bold py-3.5 px-6 rounded-xl transition-all duration-200 text-sm"
              >
                <Phone className="h-4.5 w-4.5 text-primary" />
                <span>Call Clinic</span>
              </a>
              <a
                href={whatsappGeneralUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold py-3.5 px-6 rounded-xl transition-all duration-200 text-sm"
              >
                <MessageSquare className="h-4.5 w-4.5" />
                <span>Inquire on WhatsApp</span>
              </a>
            </div>

          </div>

        </div>
      </main>
    </>
  );
}
