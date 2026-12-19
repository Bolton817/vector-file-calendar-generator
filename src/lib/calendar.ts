import {
  CalendarConfig,
  CalendarDayCell,
  HolidayItem,
  MonthCalendarData,
  MonthHolidayEntry,
  WeekStartDay,
} from '@/types/calendar';

export const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const;

export const MONTH_SHORT_NAMES = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const;

const WEEKDAY_LABELS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'] as const;

export function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

export function getDaysInMonth(year: number, monthIndex: number): number {
  return new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate();
}

/**
 * Returns day of week (0 = Sunday .. 6 = Saturday) using UTC civil date math.
 */
export function getDayOfWeek(year: number, monthIndex: number, day: number): number {
  return new Date(Date.UTC(year, monthIndex, day)).getUTCDay();
}

export function formatIsoDate(year: number, monthIndex: number, day: number): string {
  const m = String(monthIndex + 1).padStart(2, '0');
  const d = String(day).padStart(2, '0');
  return `${year}-${m}-${d}`;
}

function getWeekdayHeaders(weekStart: WeekStartDay): { label: string; isWeekend: boolean }[] {
  const startOffset = weekStart === 'monday' ? 1 : 0;
  return Array.from({ length: 7 }, (_, idx) => {
    const dow = (startOffset + idx) % 7;
    return {
      label: WEEKDAY_LABELS[dow],
      isWeekend: dow === 0 || dow === 6,
    };
  });
}

export function buildMonthGrid(
  year: number,
  monthIndex: number,
  weekStart: WeekStartDay,
  holidays: HolidayItem[]
): MonthCalendarData {
  const holidayMap = new Map<string, HolidayItem[]>();
  for (const h of holidays) {
    const list = holidayMap.get(h.date) ?? [];
    list.push(h);
    holidayMap.set(h.date, list);
  }

  const daysInCurrentMonth = getDaysInMonth(year, monthIndex);
  const firstDow = getDayOfWeek(year, monthIndex, 1);
  const weekStartDow = weekStart === 'monday' ? 1 : 0;
  const leadingDays = (firstDow - weekStartDow + 7) % 7;

  const totalUsed = leadingDays + daysInCurrentMonth;
  const rowCount = Math.ceil(totalUsed / 7);
  const totalCells = rowCount * 7;

  const prevMonthIndex = monthIndex === 0 ? 11 : monthIndex - 1;
  const prevYear = monthIndex === 0 ? year - 1 : year;
  const daysInPrevMonth = getDaysInMonth(prevYear, prevMonthIndex);

  const nextMonthIndex = monthIndex === 11 ? 0 : monthIndex + 1;
  const nextYear = monthIndex === 11 ? year + 1 : year;

  const cells: CalendarDayCell[] = [];
  const monthHolidays: MonthHolidayEntry[] = [];

  for (let i = 0; i < totalCells; i++) {
    let cellYear = year;
    let cellMonth = monthIndex;
    let cellDay: number;
    let isCurrentMonth = true;

    if (i < leadingDays) {
      cellYear = prevYear;
      cellMonth = prevMonthIndex;
      cellDay = daysInPrevMonth - leadingDays + i + 1;
      isCurrentMonth = false;
    } else if (i >= leadingDays + daysInCurrentMonth) {
      cellYear = nextYear;
      cellMonth = nextMonthIndex;
      cellDay = i - (leadingDays + daysInCurrentMonth) + 1;
      isCurrentMonth = false;
    } else {
      cellDay = i - leadingDays + 1;
    }

    const dow = getDayOfWeek(cellYear, cellMonth, cellDay);
    const isoDate = formatIsoDate(cellYear, cellMonth, cellDay);
    const cellHolidays = holidayMap.get(isoDate) ?? [];

    if (isCurrentMonth && cellHolidays.length > 0) {
      for (const h of cellHolidays) {
        monthHolidays.push({
          day: cellDay,
          date: isoDate,
          label: h.label,
          color: h.color,
        });
      }
    }

    cells.push({
      date: isoDate,
      day: cellDay,
      monthIndex: cellMonth,
      year: cellYear,
      dayOfWeek: dow,
      isCurrentMonth,
      isWeekend: dow === 0 || dow === 6,
      holidays: cellHolidays,
    });
  }

  const weeks: CalendarDayCell[][] = [];
  for (let r = 0; r < rowCount; r++) {
    weeks.push(cells.slice(r * 7, (r + 1) * 7));
  }

  return {
    year,
    monthIndex,
    monthName: MONTH_NAMES[monthIndex],
    monthShort: MONTH_SHORT_NAMES[monthIndex],
    monthNumberPadded: String(monthIndex + 1).padStart(2, '0'),
    weekdayHeaders: getWeekdayHeaders(weekStart),
    weeks,
    monthHolidays,
  };
}

export function buildYearCalendar(config: CalendarConfig): MonthCalendarData[] {
  return Array.from({ length: 12 }, (_, monthIndex) =>
    buildMonthGrid(config.year, monthIndex, config.weekStart, config.holidays)
  );
}
