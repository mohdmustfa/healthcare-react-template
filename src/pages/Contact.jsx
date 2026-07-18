import React, { useState } from 'react';
import { Phone, MapPin, Clock, MessageSquare, Send, Check } from 'lucide-react';
import { CLINIC_INFO } from '../config';
import SEO from '../components/SEO';
import MapEmbed from '../components/MapEmbed';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const whatsappUrl = `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(CLINIC_INFO.whatsappMessage)}`;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    setIsSubmitting(true);
    
    // Simulate submission delay
    setTimeout(() => {
      console.log('Inquiry Form Data:', formData);
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({ name: '', phone: '', message: '' });
    }, 1000);
  };

  return (
    <>
      <SEO 
        title="Contact Dr. Neeraj Garg | Dermatologist Clinic Dehradun" 
        description={`Get directions, check timings, and submit appointment queries to Dr. Neeraj Garg at Maheshwari Hospital, Inder Road, Dehradun. Phone: ${CLINIC_INFO.phone}.`}
        canonicalPath="/contact"
      />

      <main className="bg-secondary/10 py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-sm font-bold text-primary uppercase tracking-widest block">Get in Touch</span>
            <h1 className="text-3xl md:text-5xl font-extrabold text-primary-dark tracking-tight">
              Contact Us & Book Appointment
            </h1>
            <p className="text-muted text-base md:text-lg">
              Consult Dr. Neeraj Garg at Maheshwari Hospital, Dehradun. Submit your contact details below or reach out directly via call or WhatsApp.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* Left Column: Form Section */}
            <div className="lg:col-span-7 bg-bground border border-borderline rounded-3xl p-6 md:p-10 shadow-sm text-left">
              <h2 className="text-2xl font-extrabold text-primary-dark mb-2">Send an Inquiry</h2>
              <p className="text-muted text-xs md:text-sm mb-6">
                Fill in the details below. Our clinic coordinator will call you back to confirm a consultation slot.
              </p>

              {submitted ? (
                <div className="bg-green-50 border border-green-200 text-green-800 p-6 rounded-2xl flex flex-col items-center text-center space-y-3">
                  <div className="bg-green-500 text-white p-3 rounded-full">
                    <Check className="h-6 w-6" />
                  </div>
                  <span className="font-extrabold text-lg block">Thank You!</span>
                  <p className="text-sm leading-relaxed text-green-700">
                    Your appointment inquiry was logged successfully. We will call you shortly on the provided number.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-xs text-green-800 font-bold hover:underline"
                  >
                    Send another query
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name field */}
                  <div>
                    <label htmlFor="form-name" className="block text-xs font-bold uppercase tracking-wider text-primary-dark mb-1.5">
                      Your Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="form-name"
                      type="text"
                      required
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-secondary/20 border border-borderline focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-xl px-4 py-3 text-sm focus:outline-none transition-colors duration-200"
                    />
                  </div>

                  {/* Phone field */}
                  <div>
                    <label htmlFor="form-phone" className="block text-xs font-bold uppercase tracking-wider text-primary-dark mb-1.5">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="form-phone"
                      type="tel"
                      required
                      placeholder="Enter 10-digit mobile number"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-secondary/20 border border-borderline focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-xl px-4 py-3 text-sm focus:outline-none transition-colors duration-200"
                    />
                  </div>

                  {/* Message field */}
                  <div>
                    <label htmlFor="form-message" className="block text-xs font-bold uppercase tracking-wider text-primary-dark mb-1.5">
                      Symptoms / Message (Optional)
                    </label>
                    <textarea
                      id="form-message"
                      rows="4"
                      placeholder="Briefly state symptoms (e.g. skin rash, hair loss, nail infection)"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-secondary/20 border border-borderline focus:border-primary focus:ring-2 focus:ring-primary/20 rounded-xl px-4 py-3 text-sm focus:outline-none transition-colors duration-200"
                    ></textarea>
                  </div>

                  {/* Privacy Notice */}
                  <p className="text-[11px] text-muted leading-tight">
                    * By submitting this form, you consent to our team contacting you via telephone or SMS. We do not share your clinical reports or data.
                  </p>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark disabled:bg-primary/50 text-white font-bold py-3.5 px-6 rounded-xl shadow-lg w-full transition-all duration-300 text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                  >
                    <Send className="h-4 w-4" />
                    <span>{isSubmitting ? 'Submitting...' : 'Request Call Back'}</span>
                  </button>
                </form>
              )}
            </div>

            {/* Right Column: Contact Details, Timings & Map */}
            <div className="lg:col-span-5 space-y-6 text-left">
              {/* NAP and Channels Card */}
              <div className="bg-bground border border-borderline rounded-3xl p-6 shadow-sm space-y-4">
                <h3 className="text-xl font-bold text-primary-dark border-b border-borderline pb-3">Clinic Contact Details</h3>
                
                <div className="space-y-4 pt-1">
                  
                  {/* Address */}
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <div className="text-sm">
                      <span className="font-bold text-dark block">{CLINIC_INFO.hospitalName}</span>
                      <span className="text-muted block mt-0.5 leading-relaxed">{CLINIC_INFO.address}</span>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-primary shrink-0" />
                    <div className="text-sm">
                      <span className="font-bold text-dark block">Call and Appointment</span>
                      <a href={`tel:${CLINIC_INFO.phoneRaw}`} className="text-primary font-bold hover:underline">
                        {CLINIC_INFO.phone}
                      </a>
                    </div>
                  </div>

                  {/* WhatsApp */}
                  <div className="flex items-center gap-3">
                    <MessageSquare className="h-5 w-5 text-green-600 shrink-0" />
                    <div className="text-sm">
                      <span className="font-bold text-dark block">WhatsApp Consultation Query</span>
                      <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-green-600 font-bold hover:underline">
                        Message {CLINIC_INFO.phone}
                      </a>
                    </div>
                  </div>

                  {/* Hours */}
                  <div className="flex items-start gap-3">
                    <Clock className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <div className="text-sm">
                      <span className="font-bold text-dark block">Consultation Hours</span>
                      <span className="text-accent font-bold block mt-0.5">Open All 7 Days</span>
                      <span className="text-muted text-xs">Sat – Fri: 10:00 AM – 08:30 PM</span>
                    </div>
                  </div>

                </div>
              </div>

              {/* Map Container */}
              <div className="h-[280px] w-full flex">
                <MapEmbed height="100%" />
              </div>
            </div>

          </div>

        </div>
      </main>
    </>
  );
}
