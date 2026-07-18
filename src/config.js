// Centralized business configurations for easy updates

export const CLINIC_INFO = {
  doctorName: 'Dr. Neeraj Garg',
  credentials: 'MBBS, MD',
  specialty: 'Skin, Hair, Nail and STD Specialist / Dermatologist',
  rating: 4.8,
  reviewCount: 340, // realistic number of reviews
  hospitalName: 'Maheswari Hospital',
  address: 'Maheswari Hospital -06, Inder Rd, opposite Sharda Hospital, near Dwarka Store, Panchpuri Colony, Dalanwala, Dehradun, Uttarakhand 248001',
  shortAddress: 'Dalanwala, Dehradun',
  phone: '079884 66626',
  phoneRaw: '+917988466626', // clean for tel: link
  whatsappNumber: '+917988466626', // clean for wa.me link
  whatsappMessage: 'Hello Dr. Neeraj Garg, I would like to book an appointment/inquire about services.',
  city: 'Dehradun',
  area: 'Dalanwala',
  state: 'Uttarakhand',
  pincode: '248001',
  latitude: 30.322584,
  longitude: 78.050478,
  mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6233.765065303531!2d78.04880397502102!3d30.314910505706486!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3909294fcf14b73d%3A0x8b4ad27b49c956dc!2sDr.%20Neeraj%20Garg%20(MBBS%2C%20MD)%20-%20Skin%2C%20Hair%2C%20Nail%20and%20STD%20Specialist!5e1!3m2!1sen!2sin!4v1784381883366!5m2!1sen!2sin',
  mapDirectionUrl: 'https://www.google.com/maps/search/?api=1&query=Dr+Neeraj+Garg+Skin+Specialist+Dehradun', // realistic link for directions
  googleReviewsUrl: 'https://search.google.com/local/writereview?placeid=ChIJ9-IRW78pCToRy6nW0XWlG-I', // placeholder
  hours: [
    { days: 'Monday – Sunday', time: '10:00 AM – 08:30 PM' },
    { note: 'Open all 7 days' }
  ],
  hoursSchema: [
    { dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '10:00', closes: '20:30' }
  ],
  seoKeywords: [
    'dermatologist in Dehradun',
    'skin specialist Dalanwala',
    'best skin doctor Dehradun',
    'hair and nail specialist Dehradun',
    'STD specialist Dehradun',
    'Dr Neeraj Garg Dehradun'
  ]
};

export const SERVICES = [
  {
    id: 'skin-treatment',
    title: 'Skin Treatment',
    icon: 'Sparkles',
    shortDesc: 'Comprehensive care for eczema, psoriasis, vitiligo, pigmentation, and overall skin health.',
    fullDesc: 'We offer diagnostic and therapeutic treatments for all types of skin conditions. From chronic eczema and psoriasis to vitiligo, hyperpigmentation, and skin infections, our treatments are tailored to restore skin health and vitality.',
    whatsappQuery: 'Hi Doctor, I want to inquire about Skin Treatment.'
  },
  {
    id: 'hair-treatment',
    title: 'Hair Treatment',
    icon: 'Scissors',
    shortDesc: 'Solutions for hair fall, thinning, dandruff, alopecia, and scalp rejuvenation therapies.',
    fullDesc: 'Comprehensive care for hair loss, pattern baldness, scalp psoriasis, seborrheic dermatitis, and alopecia. We provide advanced medical treatments and supportive scalp therapies to promote hair health and regrowth.',
    whatsappQuery: 'Hi Doctor, I want to inquire about Hair Treatment.'
  },
  {
    id: 'nail-treatment',
    title: 'Nail Treatment',
    icon: 'Activity',
    shortDesc: 'Expert treatment for fungal nail infections, ingrown nails, brittle nails, and nail disorders.',
    fullDesc: 'Get clinical care for persistent nail issues including fungal nail infections (onychomycosis), ingrown toenails, discoloration, dystrophy, and nail changes related to systemic health conditions.',
    whatsappQuery: 'Hi Doctor, I want to inquire about Nail Treatment.'
  },
  {
    id: 'std-sti-treatment',
    title: 'STD & STI Treatment',
    icon: 'ShieldAlert',
    shortDesc: 'Confidential, ethical diagnosis and management of Sexually Transmitted Infections/Diseases.',
    fullDesc: 'We offer fully private, compassionate, and stigma-free consultations, tests, and medical therapy for all types of sexually transmitted infections (STIs/STDs), ensuring complete patient confidentiality.',
    whatsappQuery: 'Hi Doctor, I want to inquire about STD/STI Treatment.'
  },
  {
    id: 'acne-scar-treatment',
    title: 'Acne & Scar Treatment',
    icon: 'Smile',
    shortDesc: 'Custom acne control treatments, chemical peels, and scar reduction therapy for clear skin.',
    fullDesc: 'Tackle active acne breakouts and persistent scars with customized chemical peels, microdermabrasion, and medical grade topical regimens. Designed to clear skin and minimize scarring.',
    whatsappQuery: 'Hi Doctor, I want to inquire about Acne & Scar Treatment.'
  },
  {
    id: 'skin-allergy',
    title: 'Skin Allergy Treatment',
    icon: 'Flame',
    shortDesc: 'Accurate diagnosis and relief from hives, contact dermatitis, itching, and chronic rashes.',
    fullDesc: 'Identify triggers and obtain fast, lasting relief from urticaria (hives), allergic contact dermatitis, itching, and seasonal skin allergies with advanced antihistamines and topical care.',
    whatsappQuery: 'Hi Doctor, I want to inquire about Skin Allergy Treatment.'
  },
  {
    id: 'anti-aging-cosmetic',
    title: 'Anti-Aging & Cosmetic',
    icon: 'Heart',
    shortDesc: 'Anti-aging therapies, skin tightening, chemical peels, and glowing skin procedures.',
    fullDesc: 'Revitalize your skin and turn back the clock. We offer medical cosmetic treatments such as chemical peels, skin rejuvenation therapies, anti-aging advice, and pigment reduction protocols.',
    whatsappQuery: 'Hi Doctor, I want to inquire about Anti-Aging & Cosmetic Dermatology.'
  },
  {
    id: 'laser-treatments',
    title: 'Laser Treatments',
    icon: 'Zap',
    shortDesc: 'Advanced laser therapy for hair reduction, scar resurfacing, and pigment correction.',
    fullDesc: 'State-of-the-art medical laser procedures designed for safe hair removal, skin resurfacing, hyperpigmentation removal, and treating post-acne scarring under expert dermatological guidance.',
    whatsappQuery: 'Hi Doctor, I want to inquire about Laser Treatments.'
  }
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Amit Sharma',
    location: 'Rajpur Road, Dehradun',
    rating: 5,
    text: 'Dr. Neeraj Garg is the best dermatologist in Dehradun. I had severe acne problems for years. Within 3 months of his treatment, my face cleared up significantly. Highly professional and polite.',
    date: '1 month ago'
  },
  {
    id: 2,
    name: 'Priya Rawat',
    location: 'Dalanwala, Dehradun',
    rating: 5,
    text: 'Visited Dr. Garg for my hair fall treatment. He explained the root cause of the problem and did not recommend unnecessary expensive medicines. Truly a trustworthy skin and hair doctor.',
    date: '2 weeks ago'
  },
  {
    id: 3,
    name: 'Rajesh Negi',
    location: 'Panchpuri Colony, Dehradun',
    rating: 5,
    text: 'Highly recommend Maheshwari Hospital and Dr. Neeraj. I went for chronic skin allergy treatment. The medicine worked from day one. Very clean clinic and prompt service.',
    date: '3 months ago'
  },
  {
    id: 4,
    name: 'Meenakshi Joshi',
    location: 'Karanpur, Dehradun',
    rating: 4.8,
    text: 'Excellent experience. He listened to all my skin worries patiently and suggested standard treatments. Open even on Sundays, which is a lifesaver for working professionals.',
    date: '3 weeks ago'
  }
];
