import { CalendarConfig, CanvaFont, HolidayItem } from '@/types/calendar';

export const CANVA_FONTS: Record<CanvaFont, { label: string; cssFamily: string; category: string }> = {
  Montserrat: {
    label: 'Montserrat',
    cssFamily: "'Montserrat', sans-serif",
    category: 'Geometric Sans',
  },
  Poppins: {
    label: 'Poppins',
    cssFamily: "'Poppins', sans-serif",
    category: 'Modern Sans',
  },
  Inter: {
    label: 'Inter',
    cssFamily: "'Inter', sans-serif",
    category: 'Clean UI Sans',
  },
  Lato: {
    label: 'Lato',
    cssFamily: "'Lato', sans-serif",
    category: 'Humanist Sans',
  },
  'Playfair Display': {
    label: 'Playfair Display',
    cssFamily: "'Playfair Display', Georgia, serif",
    category: 'Editorial Serif',
  },
  Oswald: {
    label: 'Oswald',
    cssFamily: "'Oswald', sans-serif",
    category: 'Condensed Display',
  },
};

export function resolveFontFamily(fontName: string): string {
  if (fontName in CANVA_FONTS) {
    return CANVA_FONTS[fontName as CanvaFont].cssFamily;
  }
  const safeName = fontName.replace(/'/g, "\\'");
  return `'${safeName}', Georgia, serif`;
}

export const GOOGLE_FONTS_CSS_URL =
  'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Lato:wght@400;700&family=Montserrat:wght@400;500;600;700&family=Oswald:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Poppins:wght@400;500;600;700&display=swap';

export interface PageSizePreset {
  id: string;
  label: string;
  widthMm: number;
  heightMm: number;
}

export const PAGE_SIZE_PRESETS: PageSizePreset[] = [
  { id: 'a5-landscape', label: 'A5 Landscape (210 × 148 mm)', widthMm: 210, heightMm: 148 },
  { id: 'dl-desk', label: 'DL Desk (210 × 99 mm)', widthMm: 210, heightMm: 99 },
  { id: 'square-desk', label: 'Square Desk (150 × 150 mm)', widthMm: 150, heightMm: 150 },
  { id: 'a4-landscape', label: 'A4 Landscape (297 × 210 mm)', widthMm: 297, heightMm: 210 },
  { id: 'us-half-letter', label: 'US Half-Letter (216 × 140 mm)', widthMm: 216, heightMm: 140 },
];

const CAT_PUBLIC = '#D97706'; // Kenyan National Public Holiday (Sunset Orange)
const CAT_WILDLIFE = '#059669'; // Wildlife & Conservation Awareness Day (Emerald)
const CAT_SPECIAL = '#2094E4'; // International Observance / Cultural / Seasonal Event (Agency Blue)

export const KENYA_HOLIDAYS_2027: HolidayItem[] = [
  // January 2027
  { id: 'ev-01', date: '2027-01-01', label: "New Year's Day", color: CAT_PUBLIC },
  { id: 'ev-02', date: '2027-01-31', label: 'International Zebra Day', color: CAT_WILDLIFE },
  // February 2027
  { id: 'ev-03', date: '2027-02-02', label: 'World Wetlands Day', color: CAT_WILDLIFE },
  { id: 'ev-04', date: '2027-02-08', label: 'Start of Ramadan (tentative)', color: CAT_SPECIAL },
  { id: 'ev-05', date: '2027-02-14', label: "Valentine's Day", color: CAT_SPECIAL },
  { id: 'ev-06', date: '2027-02-15', label: 'World Hippopotamus Day', color: CAT_WILDLIFE },
  { id: 'ev-07', date: '2027-02-20', label: 'World Pangolin Day', color: CAT_WILDLIFE },
  { id: 'ev-08', date: '2027-02-21', label: 'World Whale Day', color: CAT_WILDLIFE },
  // March 2027
  { id: 'ev-09', date: '2027-03-03', label: 'World Wildlife Day', color: CAT_WILDLIFE },
  { id: 'ev-10', date: '2027-03-08', label: "International Women's Day", color: CAT_SPECIAL },
  { id: 'ev-11', date: '2027-03-10', label: 'Idd-ul-Fitr (tentative)', color: CAT_PUBLIC },
  { id: 'ev-12', date: '2027-03-20', label: 'International Day of Happiness', color: CAT_SPECIAL },
  { id: 'ev-13', date: '2027-03-21', label: 'International Day of Forests', color: CAT_WILDLIFE },
  { id: 'ev-14', date: '2027-03-22', label: 'World Water Day', color: CAT_WILDLIFE },
  { id: 'ev-15', date: '2027-03-26', label: 'Good Friday', color: CAT_PUBLIC },
  { id: 'ev-16', date: '2027-03-28', label: 'Easter Sunday', color: CAT_SPECIAL },
  { id: 'ev-17', date: '2027-03-29', label: 'Easter Monday', color: CAT_PUBLIC },
  // April 2027
  { id: 'ev-18', date: '2027-04-07', label: 'World Health Day', color: CAT_SPECIAL },
  { id: 'ev-19', date: '2027-04-22', label: 'Earth Day', color: CAT_WILDLIFE },
  { id: 'ev-20', date: '2027-04-25', label: 'World Penguin Day', color: CAT_WILDLIFE },
  { id: 'ev-21', date: '2027-04-27', label: 'International Hyena Day', color: CAT_WILDLIFE },
  // May 2027
  { id: 'ev-22', date: '2027-05-01', label: 'Labour Day', color: CAT_PUBLIC },
  { id: 'ev-23', date: '2027-05-03', label: 'International Leopard Day', color: CAT_WILDLIFE },
  { id: 'ev-24', date: '2027-05-08', label: 'World Migratory Bird Day', color: CAT_WILDLIFE },
  { id: 'ev-25', date: '2027-05-09', label: "Mother's Day", color: CAT_SPECIAL },
  { id: 'ev-26', date: '2027-05-16', label: 'Idd-ul-Azha / Eid al-Adha (tentative)', color: CAT_PUBLIC },
  { id: 'ev-27', date: '2027-05-17', label: 'Idd-ul-Azha Observed (tentative)', color: CAT_PUBLIC },
  { id: 'ev-28', date: '2027-05-20', label: 'World Bee Day', color: CAT_WILDLIFE },
  { id: 'ev-29', date: '2027-05-21', label: 'Endangered Species Day', color: CAT_WILDLIFE },
  { id: 'ev-30', date: '2027-05-22', label: 'International Day for Biological Diversity', color: CAT_WILDLIFE },
  { id: 'ev-31', date: '2027-05-23', label: 'World Turtle Day', color: CAT_WILDLIFE },
  { id: 'ev-32', date: '2027-05-25', label: 'Africa Day', color: CAT_SPECIAL },
  // June 2027
  { id: 'ev-33', date: '2027-06-01', label: 'Madaraka Day', color: CAT_PUBLIC },
  { id: 'ev-34', date: '2027-06-05', label: 'World Environment Day', color: CAT_WILDLIFE },
  { id: 'ev-35', date: '2027-06-08', label: 'World Oceans Day', color: CAT_WILDLIFE },
  { id: 'ev-36', date: '2027-06-16', label: 'Day of the African Child / World Sea Turtle Day', color: CAT_WILDLIFE },
  { id: 'ev-37', date: '2027-06-17', label: 'World Croc Day', color: CAT_WILDLIFE },
  { id: 'ev-38', date: '2027-06-20', label: "Father's Day", color: CAT_SPECIAL },
  { id: 'ev-39', date: '2027-06-21', label: 'World Giraffe Day', color: CAT_WILDLIFE },
  // July 2027
  { id: 'ev-40', date: '2027-07-14', label: 'World Chimpanzee Day', color: CAT_WILDLIFE },
  { id: 'ev-41', date: '2027-07-16', label: 'World Snake Day', color: CAT_WILDLIFE },
  { id: 'ev-42', date: '2027-07-29', label: 'International Tiger Day', color: CAT_WILDLIFE },
  { id: 'ev-43', date: '2027-07-31', label: 'World Ranger Day', color: CAT_WILDLIFE },
  // August 2027
  { id: 'ev-44', date: '2027-08-10', label: 'World Lion Day', color: CAT_WILDLIFE },
  { id: 'ev-45', date: '2027-08-12', label: 'World Elephant Day / World Hirola Day / International Youth Day', color: CAT_WILDLIFE },
  { id: 'ev-46', date: '2027-08-26', label: 'World African Wild Dog Day', color: CAT_WILDLIFE },
  { id: 'ev-47', date: '2027-08-30', label: 'International Whale Shark Day', color: CAT_WILDLIFE },
  // September 2027
  { id: 'ev-48', date: '2027-09-04', label: 'International Vulture Awareness Day', color: CAT_WILDLIFE },
  { id: 'ev-49', date: '2027-09-21', label: 'International Day of Peace', color: CAT_SPECIAL },
  { id: 'ev-50', date: '2027-09-22', label: 'World Rhino Day', color: CAT_WILDLIFE },
  { id: 'ev-51', date: '2027-09-24', label: 'World Gorilla Day', color: CAT_WILDLIFE },
  { id: 'ev-52', date: '2027-09-27', label: 'World Tourism Day', color: CAT_SPECIAL },
  // October 2027
  { id: 'ev-53', date: '2027-10-04', label: 'World Animal Day', color: CAT_WILDLIFE },
  { id: 'ev-54', date: '2027-10-09', label: 'World Migratory Bird Day', color: CAT_WILDLIFE },
  { id: 'ev-55', date: '2027-10-10', label: 'Mazingira Day', color: CAT_PUBLIC },
  { id: 'ev-56', date: '2027-10-11', label: 'Mazingira Day (Observed)', color: CAT_PUBLIC },
  { id: 'ev-57', date: '2027-10-20', label: 'Mashujaa Day', color: CAT_PUBLIC },
  { id: 'ev-58', date: '2027-10-29', label: 'World Lemur Day', color: CAT_WILDLIFE },
  { id: 'ev-59', date: '2027-10-31', label: 'Halloween', color: CAT_SPECIAL },
  // November 2027
  { id: 'ev-60', date: '2027-11-19', label: "International Men's Day", color: CAT_SPECIAL },
  { id: 'ev-61', date: '2027-11-21', label: 'World Fisheries Day', color: CAT_WILDLIFE },
  // December 2027
  { id: 'ev-62', date: '2027-12-01', label: 'World AIDS Day', color: CAT_SPECIAL },
  { id: 'ev-63', date: '2027-12-04', label: 'International Cheetah Day / Wildlife Conservation Day', color: CAT_WILDLIFE },
  { id: 'ev-64', date: '2027-12-10', label: 'Human Rights Day', color: CAT_SPECIAL },
  { id: 'ev-65', date: '2027-12-12', label: 'Jamhuri Day', color: CAT_PUBLIC },
  { id: 'ev-66', date: '2027-12-13', label: 'Jamhuri Day (Observed)', color: CAT_PUBLIC },
  { id: 'ev-67', date: '2027-12-25', label: 'Christmas Day', color: CAT_PUBLIC },
  { id: 'ev-68', date: '2027-12-26', label: 'Boxing Day', color: CAT_PUBLIC },
  { id: 'ev-69', date: '2027-12-27', label: 'Boxing Day (Observed)', color: CAT_PUBLIC },
  { id: 'ev-70', date: '2027-12-31', label: "New Year's Eve", color: CAT_SPECIAL },
];

export const DEFAULT_HOLIDAYS_2027: HolidayItem[] = KENYA_HOLIDAYS_2027;

export const DEFAULT_CALENDAR_CONFIG: CalendarConfig = {
  year: 2027,
  includeCover: true,
  cover: {
    subtitle: '',
    showBrandLogo: false,
  },
  monthImages: Array.from({ length: 12 }, () => null),
  weekStart: 'sunday',
  showOverflowDates: true,
  weekendStyle: {
    textColor: '#B45309',
    cellFill: '#F8FAFC',
    useCellFill: true,
  },
  holidays: DEFAULT_HOLIDAYS_2027,
  showHolidayLegend: true,
  dimensions: {
    widthMm: 210,
    heightMm: 148,
    bleedEnabled: false,
    bleedMm: 3,
    bindingSafeZoneMm: 18,
  },
  layoutPreset: 'split-50-50',
  brand: {
    name: 'STUDIO NORDIC',
    tagline: 'Thoughtful Design & Print Objects',
    phone: '+1 (555) 234-8910',
    email: 'hello@studionordic.co',
    website: 'www.studionordic.co',
    showLogoPlaceholder: true,
  },
  theme: {
    primaryColor: '#1E293B',
    accentColor: '#C2410C',
    backgroundColor: '#FFFFFF',
    textColor: '#0F172A',
    headingFont: 'Playfair Display',
    bodyFont: 'Inter',
  },
};

export interface EffectivePageGeometry {
  trimW: number;
  trimH: number;
  bleed: number;
  pageW: number;
  pageH: number;
  bindingTop: number;
  marginX: number;
  marginBottom: number;
  contentX: number;
  contentY: number;
  contentW: number;
  contentH: number;
}

export function getEffectivePageSize(
  dimensions: CalendarConfig['dimensions']
): EffectivePageGeometry {
  const trimW = dimensions.widthMm;
  const trimH = dimensions.heightMm;
  const bleed = dimensions.bleedEnabled ? dimensions.bleedMm : 0;
  const pageW = Number((trimW + bleed * 2).toFixed(2));
  const pageH = Number((trimH + bleed * 2).toFixed(2));
  const bindingTop = dimensions.bindingSafeZoneMm;
  const marginX = 9;
  const marginBottom = 7;

  const contentX = Number((bleed + marginX).toFixed(2));
  const contentY = Number((bleed + bindingTop).toFixed(2));
  const contentW = Number((trimW - marginX * 2).toFixed(2));
  const contentH = Number((trimH - bindingTop - marginBottom).toFixed(2));

  return {
    trimW,
    trimH,
    bleed,
    pageW,
    pageH,
    bindingTop,
    marginX,
    marginBottom,
    contentX,
    contentY,
    contentW,
    contentH,
  };
}
