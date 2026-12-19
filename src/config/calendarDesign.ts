import {
  LH_COLORS,
  LH_CONTACT,
  LUCKY_HOUSE_MONTHS,
} from '@/config/luckyHouse';
import { DEFAULT_CALENDAR_CONFIG, KENYA_HOLIDAYS_2027 } from '@/lib/defaults';
import { CalendarConfig } from '@/types/calendar';

/**
 * Single source of truth for the Lucky House Safaris 2027 Desk Calendar
 * rendered on localhost and exported to 13-page vector PDF (Cover + Jan–Dec)
 * and per-page SVGs.
 */
export const ACTIVE_CALENDAR_DESIGN: CalendarConfig = {
  ...DEFAULT_CALENDAR_CONFIG,
  year: 2027,
  includeCover: true,
  weekStart: 'monday',
  showOverflowDates: false,
  cover: {
    subtitle: 'Twelve Months of Wild Horizons & Global Escapes',
    imageSrc: '/monthly-images/feb-amboseli.jpg',
    showBrandLogo: true,
  },
  monthImages: LUCKY_HOUSE_MONTHS.map((m) => m.image),
  weekendStyle: {
    textColor: LH_COLORS.weekend,
    cellFill: LH_COLORS.sand,
    useCellFill: false,
  },
  holidays: KENYA_HOLIDAYS_2027,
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
    name: 'LUCKY HOUSE SAFARIS',
    tagline: 'Turning Dreams Into Destinations',
    phone: LH_CONTACT.phonePrimary,
    email: LH_CONTACT.email,
    website: LH_CONTACT.website,
    showLogoPlaceholder: false,
    logoSrc: LH_CONTACT.logoSrc,
  },
  theme: {
    primaryColor: LH_COLORS.navy,
    accentColor: LH_COLORS.orange,
    backgroundColor: LH_COLORS.cream,
    textColor: LH_COLORS.charcoal,
    headingFont: 'Playfair Display',
    bodyFont: 'Inter',
  },
};
