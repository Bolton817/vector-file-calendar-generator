/**
 * Lucky House Safaris — 2027 Desk Calendar content.
 * Source: LUCKY-HOUSE-2027-DESK-CALENDAR-BRIEF.md (Sections 2, 3, 5 & 6).
 */

export const LH_COLORS = {
  navy: '#112233', // Safari Navy — main panel
  navyLine: '#3A5068', // dashed grid separators on navy
  navyMuted: '#B9C5D1', // secondary text on navy
  cream: '#F9F8F6', // Safari 50
  sand: '#F2F0EA', // Safari 100
  stone: '#E5E0D5', // Safari 200
  khaki: '#B3A68C', // Safari 400
  bark: '#5C5443', // Safari 700
  charcoal: '#2B2A27', // Safari 900
  espresso: '#432818', // Deep Espresso
  coffee: '#5C3A21', // Roasted Coffee
  orange: '#D97706', // Sunset Orange
  gold: '#F2A93B', // Logo-sun gold (headline accent on navy)
  weekend: '#FBBF24', // weekend rows on navy
  white: '#FFFFFF',
} as const;

/** Event category colours (used for grid date circles + legend dots). */
export const LH_EVENT_COLORS = {
  public: '#D97706', // Kenyan Public Holiday — Sunset Orange (per brief §8)
  wildlife: '#059669', // Wildlife & Conservation Day — Emerald
  special: '#2094E4', // Special Date — Agency Blue
} as const;

export type LuckyHouseSeason = 'shoulder' | 'green' | 'peak' | 'festive';

export const LH_SEASONS: Record<LuckyHouseSeason, { label: string; color: string }> = {
  shoulder: { label: 'Shoulder / Dry Season', color: '#FBBF24' },
  green: { label: 'Green / Low Season', color: '#10B981' },
  peak: { label: 'Peak / Migration Season', color: '#D97706' },
  festive: { label: 'Peak / Festive Season', color: '#A855F7' },
};

export const LH_CONTACT = {
  logoSrc: '/logo/safari-logo.png',
  website: 'luckyhousetc.co.ke',
  social: '@luckyhousetc',
  email: 'info@luckyhousetc.co.ke',
  phonePrimary: '+254 708 310 541',
  phoneSecondary: '+254 758 105 151',
  address: 'Delta House, Suite 506, University Way, Nairobi',
} as const;

export const LH_TICKETING_IMAGES = [
  '/adds-on/ticketing-1.png',
  '/adds-on/ticketing-2.png',
  '/adds-on/ticketing-3.png',
] as const;

export const LH_VISA_IMAGES = [
  '/adds-on/visa-processing-1.png',
  '/adds-on/visa-processing-2.png',
] as const;

export interface LuckyHouseMonth {
  monthIndex: number;
  destination: string;
  country: string;
  category: string;
  season: LuckyHouseSeason;
  quote: string;
  image: string;
  /** CSS object-position for the hero photo crop. */
  imagePosition: string;
}

export const LUCKY_HOUSE_MONTHS: LuckyHouseMonth[] = [
  {
    monthIndex: 0,
    destination: 'Cape Town',
    country: 'South Africa',
    category: 'International Tours',
    season: 'shoulder',
    quote:
      "Table Mountain is older than the Himalayas—over 260 million years old—and drapes itself in a 'tablecloth' of cloud whenever summer winds roll in.",
    image: '/monthly-images/Jan-capetown.jpg',
    imagePosition: '50% 30%',
  },
  {
    monthIndex: 1,
    destination: 'Amboseli National Park',
    country: 'Kenya',
    category: 'Safari and Wildlife',
    season: 'shoulder',
    quote:
      'At Ol Tukai Lodge, wild elephant herds wander past the acacia lawns at dawn—framed directly beneath the snow-crowned summit of Mount Kilimanjaro.',
    image: '/monthly-images/feb-amboseli.jpg',
    imagePosition: '50% 60%',
  },
  {
    monthIndex: 2,
    destination: 'Lamu Island',
    country: 'Kenya',
    category: 'Coastal Escapes',
    season: 'shoulder',
    quote:
      'Lamu Old Town has no cars—only donkeys, handcrafted wooden dhows, and coral-stone alleys welcoming travelers since the 14th century.',
    image: '/monthly-images/mar-lamu.jpg',
    imagePosition: '50% 45%',
  },
  {
    monthIndex: 3,
    destination: 'Istanbul & Cappadocia',
    country: 'Turkey',
    category: 'International Tours',
    season: 'green',
    quote:
      "Before tulips ever bloomed in Holland, they were prized in Ottoman Istanbul—and every April, millions turn the city's parks into living tapestries.",
    image: '/monthly-images/april-instabul.jpg',
    imagePosition: '50% 25%',
  },
  {
    monthIndex: 4,
    destination: 'Kirinyaga Highlands',
    country: 'Kenya',
    category: 'Scenic Retreats',
    season: 'green',
    quote:
      "Fed by Mount Kenya's glaciers, Kirinyaga's rivers surge to life each May—making it Kenya's prime month for white-water rapids and misty highland spa escapes.",
    image: '/monthly-images/may-kirinyaga.jpg',
    imagePosition: '50% 50%',
  },
  {
    monthIndex: 5,
    destination: 'Mediterranean Voyage',
    country: 'Italy · Greece · Spain',
    category: 'Luxury Cruises',
    season: 'green',
    quote:
      'Aboard a luxury cruise, you fall asleep off the Italian coast and wake up to the whitewashed cliffs of the Aegean—without repacking a single bag.',
    image: '/monthly-images/june-greece.jpg',
    imagePosition: '50% 40%',
  },
  {
    monthIndex: 6,
    destination: 'Lake Nakuru & Elementaita',
    country: 'Kenya',
    category: 'Scenic Retreats',
    season: 'peak',
    quote:
      'Perched on a forested ridge, Sarova Lion Hill overlooks a Rift Valley sanctuary famed for both endangered rhinos and vast ribbons of pink flamingos.',
    image: '/monthly-images/july-l.nakuru.jpg',
    imagePosition: '50% 60%',
  },
  {
    monthIndex: 7,
    destination: 'Maasai Mara',
    country: 'Kenya',
    category: 'Safari and Wildlife',
    season: 'peak',
    quote:
      'Over 1.5 million wildebeest surge into the Maasai Mara each August—and at Exploreans Mara River Camp, the river drama unfolds just minutes from your tent.',
    image: '/monthly-images/aug-mara.jpg',
    imagePosition: '50% 55%',
  },
  {
    monthIndex: 8,
    destination: 'Zanzibar',
    country: 'Tanzania',
    category: 'Coastal Escapes',
    season: 'peak',
    quote:
      'At The Island Pongwe, your sanctuary sits on its own coral outcrop—stroll across at low tide, or float over turquoise waters when the ocean returns.',
    image: '/monthly-images/sept-zanzibar.jpg',
    imagePosition: '50% 55%',
  },
  {
    monthIndex: 9,
    destination: 'Serengeti & Ngorongoro',
    country: 'Tanzania',
    category: 'Safari and Wildlife',
    season: 'peak',
    quote:
      "Before descending into the Ngorongoro Crater—Earth's largest intact volcanic caldera—guests at Masailand Coffee Lodge wake to the aroma of highland Tanzanian arabica.",
    image: '/monthly-images/oct-serengeti.jpg',
    imagePosition: '50% 48%',
  },
  {
    monthIndex: 10,
    destination: 'Dubai',
    country: 'UAE',
    category: 'International Tours',
    season: 'shoulder',
    quote:
      "In November, Dubai's desert cools to golden perfection—where you can ride red dunes at sunset and dine beneath the world's tallest tower by night.",
    image: '/monthly-images/nov-dubai.jpg',
    imagePosition: '50% 50%',
  },
  {
    monthIndex: 11,
    destination: 'Diani Beach',
    country: 'Kenya',
    category: 'Coastal Escapes',
    season: 'festive',
    quote:
      "Diamonds Leisure Beach & Golf Resort pairs Diani's award-winning white sands with an 18-hole championship course—where colobus monkeys watch from the palms.",
    image: '/monthly-images/dec-diani.jpg',
    imagePosition: '50% 50%',
  },
];

/** Every image the calendar needs (used by the PDF exporter/verification). */
export const LH_ALL_ASSETS: string[] = [
  LH_CONTACT.logoSrc,
  ...LH_TICKETING_IMAGES,
  ...LH_VISA_IMAGES,
  ...LUCKY_HOUSE_MONTHS.map((m) => m.image),
];
