import { img } from '../utils/cloudinary';

export const SITE = {
  name: 'Shubhankar Group',
  phone: '+91 89264 26426',
  phoneHref: 'tel:+918926426426',
  whatsapp: '918926426426',
  email: 'Shubhankargroup@gmail.com',
  address: 'Shubhankar Group, Udaipur, Rajasthan, India',
  mapUrl: 'https://www.google.com/maps/place/SHUBHANKAR+GROUP+UDAIPUR/@24.6186158,73.8262977,17z',
  mapEmbed: 'https://maps.google.com/maps?q=SHUBHANKAR+GROUP+UDAIPUR+Udaipur&t=&z=15&ie=UTF8&iwloc=&output=embed',
  instagram: 'https://www.instagram.com/shubhankar.group/',
  linkedin: 'https://www.linkedin.com/company/shubhankar-group/',
  facebook: 'https://www.facebook.com/tatvamvillasudaipur/',
  formspree: 'https://formspree.io/f/xzdoyelz',
};

export const waLink = (text = 'Hello Shubhankar Group, I would like to know more about your projects.') =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

export const OFFICE = img('office_h4zyw9', 1200);

export const TEAM = [
  { id: '11_cg5tnz', name: 'Executive team' },
  { id: '10_rw4dwy', name: 'Shailendra Sharma' },
  { id: '9_iz5cib', name: 'Bhavesh Aggarwal' },
  { id: '7_wkgfpi', name: 'Kapil Surana' },
  { id: '5_jxtycv', name: 'Ankit Jain' },
];

export interface Review {
  quote: string;
  name: string;
  detail: string; // e.g. "Resident, Tatvam Villa"
}

/**
 * Add REAL reviews from residents here (with their permission).
 * While this list is empty, the Reviews page shows a "book a visit / read Google reviews" section instead.
 */
export const REVIEWS: Review[] = [];