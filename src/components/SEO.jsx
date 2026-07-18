import React from 'react';
import { Helmet } from 'react-helmet-async';
import { CLINIC_INFO } from '../config';

export default function SEO({ title, description, canonicalPath = '', isPage = true }) {
  const siteUrl = 'https://drneerajgargdermatologist.com'; // hypothetical production domain
  const canonicalUrl = `${siteUrl}${canonicalPath}`;
  const defaultTitle = `${CLINIC_INFO.doctorName} | Best Dermatologist & Skin Specialist in Dehradun`;
  const defaultDesc = `Consult ${CLINIC_INFO.doctorName} (MBBS, MD), the best dermatologist and skin specialist in Dalanwala, Dehradun. Treatment for Skin, Hair, Nails, and STDs. Open all 7 days at Maheshwari Hospital. Call ${CLINIC_INFO.phone}.`;
  
  const displayTitle = title ? `${title} | ${CLINIC_INFO.doctorName}` : defaultTitle;
  const displayDesc = description || defaultDesc;

  // JSON-LD Structured Data
  const schemaJson = {
    "@context": "https://schema.org",
    "@type": "Physician",
    "@id": `${siteUrl}/#physician`,
    "name": `${CLINIC_INFO.doctorName} (${CLINIC_INFO.credentials})`,
    "alternateName": "Dr. Neeraj Garg Dermatologist",
    "medicalSpecialty": "Dermatology",
    "telephone": CLINIC_INFO.phone,
    "url": siteUrl,
    "logo": `${siteUrl}/logo.png`,
    "image": `${siteUrl}/images/doctor-profile.jpg`,
    "description": defaultDesc,
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Maheswari Hospital -06, Inder Rd, opposite Sharda Hospital, near Dwarka Store, Panchpuri Colony, Dalanwala",
      "addressLocality": CLINIC_INFO.city,
      "addressRegion": CLINIC_INFO.state,
      "postalCode": CLINIC_INFO.pincode,
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": CLINIC_INFO.latitude,
      "longitude": CLINIC_INFO.longitude
    },
    "openingHoursSpecification": CLINIC_INFO.hoursSchema.map(h => ({
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": h.dayOfWeek,
      "opens": h.opens,
      "closes": h.closes
    })),
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": CLINIC_INFO.rating.toString(),
      "reviewCount": CLINIC_INFO.reviewCount.toString(),
      "bestRating": "5",
      "worstRating": "1"
    },
    "sameAs": [
      "https://maps.google.com/?cid=16292523281313475019" // approximate clinic Google Maps link
    ]
  };

  return (
    <Helmet>
      {/* Basic SEO Tags */}
      <title>{displayTitle}</title>
      <meta name="description" content={displayDesc} />
      <link rel="canonical" href={canonicalUrl} />

      {/* Meta Keywords (For search relevance hints) */}
      <meta name="keywords" content={CLINIC_INFO.seoKeywords.join(', ')} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={isPage ? "website" : "profile"} />
      <meta property="og:title" content={displayTitle} />
      <meta property="og:description" content={displayDesc} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={`${siteUrl}/images/doctor-og-image.jpg`} />
      <meta property="og:site_name" content="Dr. Neeraj Garg Dermatology" />

      {/* Twitter Cards */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={displayTitle} />
      <meta name="twitter:description" content={displayDesc} />
      <meta name="twitter:image" content={`${siteUrl}/images/doctor-og-image.jpg`} />

      {/* Geo tags for Local SEO */}
      <meta name="geo.region" content="IN-UT" />
      <meta name="geo.placename" content="Dehradun" />
      <meta name="geo.position" content={`${CLINIC_INFO.latitude};${CLINIC_INFO.longitude}`} />
      <meta name="ICBM" content={`${CLINIC_INFO.latitude}, ${CLINIC_INFO.longitude}`} />

      {/* Structured Data JSON-LD */}
      <script type="application/ld+json">
        {JSON.stringify(schemaJson)}
      </script>
    </Helmet>
  );
}
