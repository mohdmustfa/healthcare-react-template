import React from 'react';
import { MapPin } from 'lucide-react';
import { CLINIC_INFO } from '../config';

export default function MapEmbed({ height = '400px' }) {
  return (
    <div className="relative w-full rounded-2xl overflow-hidden border border-borderline shadow-sm bg-secondary/10">
      <iframe
        src={CLINIC_INFO.mapEmbedUrl}
        width="100%"
        height={height}
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title={`Google Maps location of ${CLINIC_INFO.hospitalName} in Dehradun`}
        className="w-full grayscale hover:grayscale-0 transition-all duration-500"
      ></iframe>
      <div className="absolute bottom-4 left-4 right-4 bg-bground/95 backdrop-blur-sm p-3.5 rounded-xl border border-borderline flex items-start gap-2.5 shadow-md">
        <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
        <div>
          <span className="font-bold text-xs text-primary-dark block mb-0.5">{CLINIC_INFO.hospitalName}</span>
          <span className="text-[11px] text-muted leading-tight block">{CLINIC_INFO.address}</span>
        </div>
      </div>
    </div>
  );
}
