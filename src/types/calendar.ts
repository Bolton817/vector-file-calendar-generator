import { z } from 'zod';

export const WEEK_START_VALUES = ['sunday', 'monday'] as const;
export type WeekStartDay = (typeof WEEK_START_VALUES)[number];

export const LAYOUT_PRESET_VALUES = ['split-50-50', 'split-40-60', 'top-banner'] as const;
export type LayoutPreset = (typeof LAYOUT_PRESET_VALUES)[number];

export const CANVA_FONT_VALUES = [
  'Montserrat',
  'Poppins',
  'Inter',
  'Lato',
  'Playfair Display',
  'Oswald',
] as const;
export type CanvaFont = (typeof CANVA_FONT_VALUES)[number];

const HEX_COLOR_REGEX = /^#[0-9a-fA-F]{6}$/;

export const holidayItemSchema = z.object({
  id: z.string().min(1).max(64),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Date must be YYYY-MM-DD'),
  label: z.string().trim().min(1).max(120),
  color: z.string().regex(HEX_COLOR_REGEX).default('#C2410C'),
});

export type HolidayItem = z.infer<typeof holidayItemSchema>;

export const calendarConfigSchema = z.object({
  year: z.coerce.number().int().min(1900).max(2100).default(2027),
  includeCover: z.boolean().default(true),
  cover: z
    .object({
      subtitle: z.string().max(120).default(''),
      yearFont: z.string().min(1).max(120).optional(),
      imageSrc: z.string().max(300).optional(),
      showBrandLogo: z.boolean().default(false),
    })
    .default({
      subtitle: '',
      showBrandLogo: false,
    }),
  monthImages: z.array(z.string().nullable()).length(12).optional(),
  weekStart: z.enum(WEEK_START_VALUES).default('sunday'),
  showOverflowDates: z.boolean().default(true),
  weekendStyle: z.object({
    textColor: z.string().regex(HEX_COLOR_REGEX).default('#B45309'),
    cellFill: z.string().regex(HEX_COLOR_REGEX).default('#F8FAFC'),
    useCellFill: z.boolean().default(true),
  }),
  holidays: z.array(holidayItemSchema).default([]),
  showHolidayLegend: z.boolean().default(true),
  dimensions: z.object({
    widthMm: z.coerce.number().min(80).max(450).default(210),
    heightMm: z.coerce.number().min(60).max(450).default(148),
    bleedEnabled: z.boolean().default(false),
    bleedMm: z.coerce.number().min(0).max(15).default(3),
    bindingSafeZoneMm: z.coerce.number().min(0).max(40).default(18),
  }),
  layoutPreset: z.enum(LAYOUT_PRESET_VALUES).default('split-50-50'),
  brand: z.object({
    name: z.string().max(80).default('STUDIO NORDIC'),
    tagline: z.string().max(120).default('Thoughtful Design & Print Objects'),
    phone: z.string().max(40).default('+1 (555) 234-8910'),
    email: z.string().max(80).default('hello@studionordic.co'),
    website: z.string().max(80).default('www.studionordic.co'),
    showLogoPlaceholder: z.boolean().default(true),
    logoSrc: z.string().max(300).optional(),
  }),
  theme: z.object({
    primaryColor: z.string().regex(HEX_COLOR_REGEX).default('#1E293B'),
    accentColor: z.string().regex(HEX_COLOR_REGEX).default('#C2410C'),
    backgroundColor: z.string().regex(HEX_COLOR_REGEX).default('#FFFFFF'),
    textColor: z.string().regex(HEX_COLOR_REGEX).default('#0F172A'),
    headingFont: z.string().min(1).max(120).default('Playfair Display'),
    bodyFont: z.string().min(1).max(120).default('Inter'),
  }),
});

export type CalendarConfig = z.infer<typeof calendarConfigSchema>;

export interface CalendarDayCell {
  date: string; // YYYY-MM-DD
  day: number;
  monthIndex: number; // 0-11
  year: number;
  dayOfWeek: number; // 0 = Sun ... 6 = Sat
  isCurrentMonth: boolean;
  isWeekend: boolean;
  holidays: HolidayItem[];
}

export interface MonthHolidayEntry {
  day: number;
  date: string;
  label: string;
  color: string;
}

export interface MonthCalendarData {
  year: number;
  monthIndex: number; // 0-11
  monthName: string;
  monthShort: string;
  monthNumberPadded: string; // "01" .. "12"
  weekdayHeaders: { label: string; isWeekend: boolean }[];
  weeks: CalendarDayCell[][];
  monthHolidays: MonthHolidayEntry[];
}
