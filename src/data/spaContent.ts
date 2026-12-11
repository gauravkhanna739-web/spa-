export type ServiceCategory =
  | 'Traditional Thai'
  | 'Oil & Relaxation'
  | 'Targeted Relief';

export interface SpaService {
  id: string;
  number: string;
  name: string;
  category: ServiceCategory;
  duration: string;
  priceInr: string;
  description: string;
  highlights: string[];
  imageUrl?: string;
  illustrationKey?: 'swedish' | 'fullbody' | 'headshoulder';
  featured?: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  aspect: 'wide' | 'standard';
}

export interface GuestReview {
  id: string;
  author: string;
  role: string;
  service: string;
  rating: number;
  timeAgo: string;
  quote: string;
}

export interface BusinessProfile {
  name: string;
  shortName: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappDigits: string;
  address: string;
  timing: string;
  heroHeadline: string;
  heroSubheadline: string;
  aboutHeading: string;
  aboutParagraph1: string;
  aboutParagraph2: string;
  googleRating: string;
  googleReviewCount: string;
}

export interface SpaContentState {
  business: BusinessProfile;
  services: SpaService[];
  gallery: GalleryItem[];
  reviews: GuestReview[];
}

export const SPA_IMAGES = {
  hero: '/src/assets/images/hero_thai_spa_1796997451609.jpg',
  thaiMassage: '/src/assets/images/service_thai_massage_1796997451000.jpg',
  aromatherapy: '/src/assets/images/service_aromatherapy_1796997451027.jpg',
  deepTissue: '/src/assets/images/service_deep_tissue_1796997452618.jpg',
  footReflexology: '/src/assets/images/service_foot_reflexology_1796997452465.jpg',
  spaLounge: '/src/assets/images/gallery_spa_lounge_1796997451373.jpg',
} as const;

export const DEFAULT_SPA_CONTENT: SpaContentState = {
  business: {
    name: 'Electronic City Thai Massage Spa',
    shortName: 'Electronic City Thai Spa',
    phoneDisplay: '+91 93343 78239',
    phoneHref: 'tel:+919334378239',
    whatsappDigits: '919334378239',
    address:
      'Celebrity Paradise Layout, Doddathoguru, Electronic City Phase 1, Bengaluru, Karnataka 560100',
    timing: 'Open 24 Hours',
    heroHeadline: 'Relax, Refresh & Rejuvenate',
    heroSubheadline:
      'A five-star sanctuary of authentic Thai healing arts, warm botanical oils, and private suites in Electronic City Phase 1—welcoming guests day and night.',
    aboutHeading: 'A Tranquil Sanctuary in the Heart of Electronic City',
    aboutParagraph1:
      'Tucked inside Celebrity Paradise Layout in Doddathoguru, Electronic City Thai Massage Spa offers an unhurried retreat from Bengaluru’s fast-paced technology corridor. Every private suite is composed in dark teak, warm travertine, and gentle amber lantern light to quiet the senses from the moment you arrive.',
    aboutParagraph2:
      'Our certified therapists combine time-honored Thai Sen energy line work with restorative modern bodywork using organic cold-pressed lemongrass, jasmine, and sandalwood oils. Because rest cannot always wait for business hours, our sanctuary remains open 24 hours a day with fresh linens, steam-sanitized rooms, and warm herbal tea service.',
    googleRating: '4.9',
    googleReviewCount: '380+ Google Reviews',
  },
  services: [
    {
      id: 'thai-massage',
      number: '01',
      name: 'Thai Massage',
      category: 'Traditional Thai',
      duration: '60 / 90 Mins',
      priceInr: '₹2,200',
      description:
        'Performed on a cushioned floor mat in breathable linen attire, combining rhythmic acupressure along Sen energy pathways with assisted yogic stretching to restore joint mobility and deep vitality.',
      highlights: ['Dry oil-free therapy', 'Assisted stretching', 'Posture & spine alignment'],
      imageUrl: SPA_IMAGES.thaiMassage,
      featured: true,
    },
    {
      id: 'aromatherapy',
      number: '02',
      name: 'Aromatherapy',
      category: 'Oil & Relaxation',
      duration: '60 / 90 Mins',
      priceInr: '₹2,500',
      description:
        'Slow, flowing palm strokes paired with bespoke warm blends of Thai lemongrass, frangipani, and lavender essential oils to calm the nervous system and elevate deep sleep quality.',
      highlights: ['Warm organic botanicals', 'Lymphatic calming strokes', 'Sensory stress relief'],
      imageUrl: SPA_IMAGES.aromatherapy,
      featured: true,
    },
    {
      id: 'deep-tissue',
      number: '03',
      name: 'Deep Tissue',
      category: 'Targeted Relief',
      duration: '60 / 90 Mins',
      priceInr: '₹2,600',
      description:
        'Focused, deliberate myofascial pressure targeting chronic knots across the lower back, glutes, and shoulders—ideal for tech professionals, runners, and long-haul travelers.',
      highlights: ['Chronic knot release', 'Myofascial trigger work', 'Customized firm pressure'],
      imageUrl: SPA_IMAGES.deepTissue,
      featured: true,
    },
    {
      id: 'foot-reflexology',
      number: '04',
      name: 'Foot Reflexology',
      category: 'Targeted Relief',
      duration: '45 / 60 Mins',
      priceInr: '₹1,400',
      description:
        'Begins with a warm hammered-brass marigold and sea-salt foot soak, followed by precision Thai wooden-stick and thumb reflexology mapped to restore systemic organ balance and lighten tired legs.',
      highlights: ['Warm brass herbal soak', 'Traditional wooden stick', 'Lower-leg circulation'],
      imageUrl: SPA_IMAGES.footReflexology,
      featured: true,
    },
    {
      id: 'swedish-massage',
      number: '05',
      name: 'Swedish Massage',
      category: 'Oil & Relaxation',
      duration: '60 / 90 Mins',
      priceInr: '₹2,100',
      description:
        'Classic European long-gliding effleurage and gentle kneading strokes that melt surface muscle fatigue, stimulate healthy blood flow, and leave skin nourished with warm almond oil.',
      highlights: ['Silky effleurage strokes', 'Improved circulation', 'Gentle full-body calm'],
      illustrationKey: 'swedish',
      featured: false,
    },
    {
      id: 'full-body-massage',
      number: '06',
      name: 'Full Body Massage',
      category: 'Oil & Relaxation',
      duration: '75 / 105 Mins',
      priceInr: '₹2,900',
      description:
        'Our signature head-to-toe restorative ritual uniting warm aromatic oil bodywork, heated basalt stone placement along the spine, and unhurried scalp relaxation.',
      highlights: ['Head-to-toe renewal', 'Warm basalt stones', 'Complimentary herbal tea'],
      illustrationKey: 'fullbody',
      featured: false,
    },
    {
      id: 'head-shoulder-massage',
      number: '07',
      name: 'Head & Shoulder Massage',
      category: 'Targeted Relief',
      duration: '30 / 45 Mins',
      priceInr: '₹1,200',
      description:
        'Concentrated upper-trapezius, cervical neck, temple, and cranial acupressure engineered to dissolve screen-induced stiffness, tension headaches, and mental fatigue.',
      highlights: ['Neck & trapezius relief', 'Temple acupressure', 'Ideal express reset'],
      illustrationKey: 'headshoulder',
      featured: false,
    },
  ],
  gallery: [
    {
      id: 'gal-1',
      title: 'Royal Teak Sanctuary Suite',
      subtitle: 'Private candlelit suite with silk daybed & lotus basin',
      imageUrl: SPA_IMAGES.hero,
      aspect: 'wide',
    },
    {
      id: 'gal-2',
      title: 'Herbal Tea & Relaxation Lounge',
      subtitle: 'Obsidian stone & travertine welcome pavilion',
      imageUrl: SPA_IMAGES.spaLounge,
      aspect: 'standard',
    },
    {
      id: 'gal-3',
      title: 'Traditional Thai Lattice Room',
      subtitle: 'Cushioned organic linen mats for authentic floor therapy',
      imageUrl: SPA_IMAGES.thaiMassage,
      aspect: 'standard',
    },
    {
      id: 'gal-4',
      title: 'Botanical Essence Apothecary',
      subtitle: 'Cold-pressed lemongrass, frangipani & warm basalt stones',
      imageUrl: SPA_IMAGES.aromatherapy,
      aspect: 'standard',
    },
    {
      id: 'gal-5',
      title: 'Executive Deep Tissue Chamber',
      subtitle: 'Warm espresso timber walls with brushed brass sconces',
      imageUrl: SPA_IMAGES.deepTissue,
      aspect: 'standard',
    },
    {
      id: 'gal-6',
      title: 'Brass Marigold Reflexology Lounge',
      subtitle: 'Plush cream seating with petal-infused copper soaking bowls',
      imageUrl: SPA_IMAGES.footReflexology,
      aspect: 'wide',
    },
  ],
  reviews: [
    {
      id: 'rev-1',
      author: 'Ananya Deshmukh',
      role: 'Product Manager, Electronic City Phase 1',
      service: 'Aromatherapy',
      rating: 5,
      timeAgo: '2 weeks ago',
      quote:
        'Walked in after a late deployment at 11:30 PM and was blown away by the serenity. The dark wood suites smell faintly of lemongrass, the linen is spotless, and the therapist checked pressure thoughtfully throughout.',
    },
    {
      id: 'rev-2',
      author: 'Vikramaditya Rao',
      role: 'Principal Engineer, Doddathoguru',
      service: 'Deep Tissue',
      rating: 5,
      timeAgo: '1 month ago',
      quote:
        'Easily the finest deep tissue therapy in Electronic City. My shoulder knots from months of desk work melted away in one 90-minute session. Booking directly on WhatsApp took under a minute.',
    },
    {
      id: 'rev-3',
      author: 'Priya Nair',
      role: 'Resident, Celebrity Paradise Layout',
      service: 'Foot Reflexology',
      rating: 5,
      timeAgo: '3 weeks ago',
      quote:
        'Feels like stepping into a five-star Chiang Mai resort right in our neighborhood. The warm marigold brass foot soak followed by reflexology and ginger tea is pure bliss.',
    },
    {
      id: 'rev-4',
      author: 'Karthik Subramanian',
      role: 'Management Consultant, Bengaluru',
      service: 'Thai Massage',
      rating: 5,
      timeAgo: '1 month ago',
      quote:
        'Open 24 hours is a lifesaver after red-eye flights into Bengaluru. Authentic Thai stretching technique—zero rush, genuine hospitality, and deeply rejuvenating.',
    },
  ],
};

const STORAGE_KEY = 'ec_thai_spa_content_v1';

export function loadSpaContent(): SpaContentState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SPA_CONTENT;
    const parsed = JSON.parse(raw) as Partial<SpaContentState>;
    return {
      business: { ...DEFAULT_SPA_CONTENT.business, ...(parsed.business ?? {}) },
      services:
        Array.isArray(parsed.services) && parsed.services.length > 0
          ? parsed.services
          : DEFAULT_SPA_CONTENT.services,
      gallery:
        Array.isArray(parsed.gallery) && parsed.gallery.length > 0
          ? parsed.gallery
          : DEFAULT_SPA_CONTENT.gallery,
      reviews:
        Array.isArray(parsed.reviews) && parsed.reviews.length > 0
          ? parsed.reviews
          : DEFAULT_SPA_CONTENT.reviews,
    };
  } catch {
    return DEFAULT_SPA_CONTENT;
  }
}

export function saveSpaContent(content: SpaContentState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
  } catch {
    // Ignore storage quota issues gracefully
  }
}

export function resetSpaContent(): SpaContentState {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
  return DEFAULT_SPA_CONTENT;
}
