import {
  LH_COLORS,
  LH_CONTACT,
  LH_SEASONS,
  LUCKY_HOUSE_MONTHS,
} from '@/config/luckyHouse';
import { buildMonthGrid } from '@/lib/calendar';
import { normalizeHex } from '@/lib/color';
import { getEffectivePageSize } from '@/lib/defaults';
import { CalendarConfig } from '@/types/calendar';

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function n(num: number): string {
  return Number(num.toFixed(2)).toString();
}

function svgFontStack(font: string): string {
  if (font === 'Playfair Display') {
    return 'Playfair Display, Georgia, serif';
  }
  if (
    font === 'Montserrat' ||
    font === 'Poppins' ||
    font === 'Inter' ||
    font === 'Lato' ||
    font === 'Oswald'
  ) {
    return `${font}, sans-serif`;
  }
  return `${font}, Georgia, serif`;
}

function wrapQuoteLines(text: string, maxChars = 62): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    if ((current + ' ' + word).trim().length > maxChars && current) {
      lines.push(current.trim());
      current = word;
    } else {
      current = (current + ' ' + word).trim();
    }
  }
  if (current) lines.push(current.trim());
  return lines.slice(0, 3);
}

function buildWaveBackdropGroup(bleed: number, trimW: number, trimH: number): string {
  return [
    `  <g id="wave-backdrop">`,
    `    <path d="M ${n(-bleed)} ${n(-bleed)} L 97 ${n(-bleed)} C 87 24, 108 54, 97 82 C 89 101, 97 118, 93 135 L ${n(-bleed)} 135 Z" fill="${LH_COLORS.white}" />`,
    `    <path d="M ${n(-bleed)} ${n(-bleed)} L 95.3 ${n(-bleed)} C 85.3 24, 106.3 54, 95.3 82 C 87.3 101, 95.3 118, 91.3 135 L ${n(-bleed)} 135 Z" fill="${LH_COLORS.orange}" />`,
    `    <path d="M ${n(-bleed)} ${n(-bleed)} L 93.2 ${n(-bleed)} C 83.2 24, 104.2 54, 93.2 82 C 85.2 101, 93.2 118, 89.2 135 L ${n(-bleed)} 135 Z" fill="${LH_COLORS.gold}" />`,
    `    <path d="M ${n(-bleed)} ${n(-bleed)} L 92.3 ${n(-bleed)} C 82.3 24, 103.3 54, 92.3 82 C 84.3 101, 92.3 118, 88.3 135 L ${n(-bleed)} 135 Z" fill="${LH_COLORS.navy}" />`,
    `  </g>`,
  ].join('\n');
}

function buildContactBarGroup(bodyFont: string, bleed: number, trimW: number, trimH: number): string {
  const barY = bleed + trimH - 19;
  const barW = trimW + bleed * 2;
  const barH = 19 + bleed;
  const leftX = bleed + 7;

  return [
    `  <g id="contact-footer">`,
    `    <polygon points="0,${n(barY + 2.2)} ${n(barW)},${n(barY)} ${n(barW)},${n(barY + barH)} 0,${n(barY + barH)}" fill="${LH_COLORS.white}" />`,
    `    <line x1="0" y1="${n(barY + 2.2)}" x2="${n(barW)}" y2="${n(barY)}" stroke="${LH_COLORS.stone}" stroke-width="0.35" />`,
    `    <polygon points="123,${n(barY + barH)} 131,${n(barY + 1)} 132.1,${n(barY + 1)} 124.1,${n(barY + barH)}" fill="${LH_COLORS.navy}" />`,
    `    <polygon points="120.8,${n(barY + barH)} 128.8,${n(barY + 1.05)} 129.5,${n(barY + 1.05)} 121.5,${n(barY + barH)}" fill="${LH_COLORS.orange}" />`,
    `    <text x="${n(leftX)}" y="${n(barY + 7.5)}" font-family="${escapeXml(bodyFont)}" font-size="2.15" font-weight="600" fill="${LH_COLORS.charcoal}">${escapeXml(`${LH_CONTACT.website}  ·  ${LH_CONTACT.email}`)}</text>`,
    `    <text x="${n(leftX)}" y="${n(barY + 13.5)}" font-family="${escapeXml(bodyFont)}" font-size="2.05" font-weight="500" fill="${LH_COLORS.bark}">${escapeXml(LH_CONTACT.address)}</text>`,
    `    <text x="139" y="${n(barY + 6.5)}" font-family="${escapeXml(bodyFont)}" font-size="1.9" font-weight="600" fill="${LH_COLORS.bark}">Call to Know More</text>`,
    `    <text x="139" y="${n(barY + 10.6)}" font-family="${escapeXml(bodyFont)}" font-size="3.05" font-weight="700" fill="${LH_COLORS.navy}">${escapeXml(LH_CONTACT.phonePrimary)}</text>`,
    `    <text x="139" y="${n(barY + 14.2)}" font-family="${escapeXml(bodyFont)}" font-size="1.75" font-weight="500" fill="${LH_COLORS.orange}">${escapeXml(`${LH_CONTACT.phoneSecondary} · ${LH_CONTACT.social}`)}</text>`,
    `  </g>`,
  ].join('\n');
}

function buildServiceCardsGroup(
  x: number,
  y: number,
  w: number,
  h: number,
  gap: number,
  bodyFont: string
): string {
  const cardW = (w - gap) / 2;
  const x2 = x + cardW + gap;
  return [
    `  <g id="service-addons">`,
    `    <rect x="${n(x)}" y="${n(y)}" width="${n(cardW)}" height="${n(h)}" rx="1.8" fill="${LH_COLORS.white}" stroke="${LH_COLORS.stone}" stroke-width="0.3" />`,
    `    <text x="${n(x + cardW / 2)}" y="${n(y + h - 2.2)}" text-anchor="middle" font-family="${escapeXml(bodyFont)}" font-size="2.1" font-weight="700" fill="${LH_COLORS.navy}">Air ticketing</text>`,
    `    <rect x="${n(x2)}" y="${n(y)}" width="${n(cardW)}" height="${n(h)}" rx="1.8" fill="${LH_COLORS.white}" stroke="${LH_COLORS.stone}" stroke-width="0.3" />`,
    `    <text x="${n(x2 + cardW / 2)}" y="${n(y + h - 2.2)}" text-anchor="middle" font-family="${escapeXml(bodyFont)}" font-size="2.1" font-weight="700" fill="${LH_COLORS.navy}">Visa processing</text>`,
    `  </g>`,
  ].join('\n');
}

export function buildCoverSvg(config: CalendarConfig): string {
  const geom = getEffectivePageSize(config.dimensions);
  const { pageW, pageH, trimW, trimH, bleed, bindingTop } = geom;

  const yearFont = svgFontStack(config.cover?.yearFont || config.theme.headingFont);
  const bodyFont = svgFontStack(config.theme.bodyFont);
  const leftSafeTop = bleed + Math.max(19, bindingTop + 1);

  return [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<svg xmlns="http://www.w3.org/2000/svg" width="${n(pageW)}mm" height="${n(pageH)}mm" viewBox="0 0 ${n(pageW)} ${n(pageH)}">`,
    `  <g id="background">`,
    `    <rect x="0" y="0" width="${n(pageW)}" height="${n(pageH)}" fill="${LH_COLORS.navy}" />`,
    `    <rect x="${n(bleed + 80)}" y="0" width="${n(trimW - 80 + bleed)}" height="${n(bleed + 131)}" fill="${LH_COLORS.sand}" />`,
    `  </g>`,
    buildWaveBackdropGroup(bleed, trimW, trimH),
    `  <g id="brand-logo-slot">`,
    `    <rect x="${n(bleed + 6.5)}" y="${n(leftSafeTop)}" width="54" height="19" rx="2" fill="${LH_COLORS.cream}" stroke="${LH_COLORS.gold}" stroke-width="0.35" />`,
    `    <text x="${n(bleed + 33.5)}" y="${n(leftSafeTop + 10.5)}" text-anchor="middle" font-family="${escapeXml(yearFont)}" font-size="3.2" font-weight="700" fill="${LH_COLORS.navy}">LUCKY HOUSE SAFARIS</text>`,
    `  </g>`,
    `  <g id="cover-year">`,
    `    <rect x="${n(bleed + 6.5)}" y="${n(leftSafeTop + 27)}" width="18" height="0.7" fill="${LH_COLORS.orange}" />`,
    `    <text x="${n(bleed + 6.5)}" y="${n(leftSafeTop + 53)}" font-family="${escapeXml(yearFont)}" font-size="25" font-weight="700" fill="${LH_COLORS.gold}">${config.year}</text>`,
    `    <text x="${n(bleed + 6.5)}" y="${n(leftSafeTop + 60)}" font-family="${escapeXml(yearFont)}" font-style="italic" font-size="2.6" fill="${LH_COLORS.cream}">${escapeXml(config.cover?.subtitle ?? '')}</text>`,
    `    <rect x="${n(bleed + 6.5)}" y="${n(leftSafeTop + 64)}" width="18" height="0.7" fill="${LH_COLORS.orange}" />`,
    `  </g>`,
    buildServiceCardsGroup(bleed + 6.5, leftSafeTop + 83.5, 82, 24.5, 2.4, bodyFont),
    buildContactBarGroup(bodyFont, bleed, trimW, trimH),
    `</svg>`,
  ].join('\n');
}

export function buildMonthSvg(config: CalendarConfig, monthIndex: number): string {
  const safeMonth = Math.max(0, Math.min(11, Math.floor(monthIndex)));
  const geom = getEffectivePageSize(config.dimensions);
  const { pageW, pageH, trimW, trimH, bleed, bindingTop } = geom;

  const monthData = buildMonthGrid(
    config.year,
    safeMonth,
    config.weekStart,
    config.holidays
  );
  const monthInfo = LUCKY_HOUSE_MONTHS[safeMonth] ?? LUCKY_HOUSE_MONTHS[0];
  const seasonInfo = LH_SEASONS[monthInfo.season];

  const headingFont = svgFontStack(config.theme.headingFont);
  const bodyFont = svgFontStack(config.theme.bodyFont);
  const accentColor = normalizeHex(config.theme.accentColor, LH_COLORS.orange);

  const leftSafeTop = bleed + Math.max(19, bindingTop + 1);
  const leftX = bleed + 6.5;
  const gridTopY = leftSafeTop + 28.5;
  const rowH = 5.8;
  const weekCount = monthData.weeks.length;
  const colW = (81.5 - 6.5) / weekCount;

  // Transposed M..S rows
  const gridLines: string[] = [];
  const rowLabels: string[] = [];
  const dateNodes: string[] = [];

  monthData.weekdayHeaders.forEach((wd, rowIdx) => {
    const rowY = gridTopY + rowIdx * rowH;
    const textY = rowY + 3.8;
    const labelColor = wd.isWeekend ? LH_COLORS.weekend : LH_COLORS.white;
    rowLabels.push(
      `    <text x="${n(leftX)}" y="${n(textY)}" font-family="${escapeXml(bodyFont)}" font-size="2.25" font-weight="700" fill="${labelColor}">${escapeXml(wd.label.slice(0, 1))}</text>`
    );

    if (rowIdx < 6) {
      gridLines.push(
        `    <line x1="${n(leftX)}" y1="${n(rowY + rowH)}" x2="${n(leftX + 81.5)}" y2="${n(rowY + rowH)}" stroke="${LH_COLORS.navyLine}" stroke-width="0.3" stroke-dasharray="0.6 0.8" />`
      );
    }

    monthData.weeks.forEach((week, colIdx) => {
      const cell = week[rowIdx];
      if (!cell) return;
      const showNumber = cell.isCurrentMonth || config.showOverflowDates;
      if (!showNumber) return;

      const cx = leftX + 6.5 + (colIdx + 0.5) * colW;
      const cy = rowY + rowH / 2;
      const primaryHoliday = cell.isCurrentMonth ? cell.holidays[0] : undefined;
      const holidayColor = primaryHoliday
        ? normalizeHex(primaryHoliday.color, accentColor)
        : null;
      const dayLabel = String(cell.day).padStart(2, '0');

      if (holidayColor) {
        dateNodes.push(
          `    <circle cx="${n(cx)}" cy="${n(cy)}" r="2.25" fill="${holidayColor}" />`,
          `    <text x="${n(cx)}" y="${n(cy + 0.8)}" text-anchor="middle" font-family="${escapeXml(bodyFont)}" font-size="2.2" font-weight="700" fill="${LH_COLORS.white}">${dayLabel}</text>`
        );
      } else {
        const numColor = !cell.isCurrentMonth
          ? LH_COLORS.navyLine
          : cell.isWeekend
          ? LH_COLORS.weekend
          : LH_COLORS.white;
        dateNodes.push(
          `    <text x="${n(cx)}" y="${n(cy + 0.8)}" text-anchor="middle" font-family="${escapeXml(bodyFont)}" font-size="2.2" font-weight="500" fill="${numColor}">${dayLabel}</text>`
        );
      }
    });
  });

  // Bottom Events List
  const legendTopY = gridTopY + 7 * rowH + 2.2;
  const legendLines: string[] = [];
  if (config.showHolidayLegend && monthData.monthHolidays.length > 0) {
    legendLines.push(
      `  <g id="holiday-legend">`,
      `    <line x1="${n(leftX)}" y1="${n(legendTopY - 0.8)}" x2="${n(leftX + 81.5)}" y2="${n(legendTopY - 0.8)}" stroke="${LH_COLORS.navyLine}" stroke-width="0.25" />`
    );
    const colWLeg = 40.5;
    const rowStep = 2.6;
    monthData.monthHolidays.forEach((entry, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const x = leftX + col * colWLeg;
      const y = legendTopY + 1.8 + row * rowStep;
      const dotColor = normalizeHex(entry.color, accentColor);
      const dateStr = `${monthData.monthShort} ${entry.day}`;
      legendLines.push(
        `    <circle cx="${n(x + 0.6)}" cy="${n(y - 0.5)}" r="0.55" fill="${dotColor}" />`,
        `    <text x="${n(x + 1.8)}" y="${n(y)}" font-family="${escapeXml(bodyFont)}" font-size="1.42" fill="${LH_COLORS.navyMuted}"><tspan font-weight="700" fill="${LH_COLORS.white}">${escapeXml(dateStr)}</tspan> ${escapeXml(entry.label)}</text>`
      );
    });
    legendLines.push(`  </g>`);
  }

  const quoteLines = wrapQuoteLines(`“${monthInfo.quote}”`);
  const quoteTextNodes = quoteLines
    .map(
      (line, idx) =>
        `    <text x="${n(bleed + 103.5)}" y="${n(bleed + 91 + idx * 2.7)}" font-family="${escapeXml(headingFont)}" font-style="italic" font-size="2.02" fill="${LH_COLORS.bark}">${escapeXml(line)}</text>`
    )
    .join('\n');

  return [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<svg xmlns="http://www.w3.org/2000/svg" width="${n(pageW)}mm" height="${n(pageH)}mm" viewBox="0 0 ${n(pageW)} ${n(pageH)}">`,
    `  <g id="background">`,
    `    <rect x="0" y="0" width="${n(pageW)}" height="${n(pageH)}" fill="${LH_COLORS.cream}" />`,
    `    <rect x="${n(bleed + 82)}" y="0" width="${n(trimW - 82 + bleed)}" height="${n(bleed + 81)}" fill="${LH_COLORS.sand}" />`,
    `    <rect x="${n(bleed + 82)}" y="${n(bleed + 81)}" width="${n(trimW - 82 + bleed)}" height="0.7" fill="${LH_COLORS.orange}" />`,
    `  </g>`,
    `  <g id="destination-quote">`,
    `    <circle cx="${n(bleed + 102)}" cy="${n(bleed + 85.4)}" r="1" fill="${seasonInfo.color}" />`,
    `    <text x="${n(bleed + 104.5)}" y="${n(bleed + 86.5)}" font-family="${escapeXml(headingFont)}" font-size="3.5" font-weight="700" fill="${LH_COLORS.espresso}">${escapeXml(`${monthInfo.destination} · ${monthInfo.country}`)}</text>`,
    `    <rect x="${n(bleed + 101)}" y="${n(bleed + 88.8)}" width="0.65" height="9" fill="${LH_COLORS.orange}" />`,
    quoteTextNodes,
    `  </g>`,
    buildServiceCardsGroup(bleed + 101, bleed + 102.6, 103, 24.8, 3, bodyFont),
    buildWaveBackdropGroup(bleed, trimW, trimH),
    `  <g id="brand-logo-slot">`,
    `    <rect x="${n(leftX)}" y="${n(leftSafeTop)}" width="49" height="17.2" rx="2" fill="${LH_COLORS.cream}" stroke="${LH_COLORS.gold}" stroke-width="0.35" />`,
    `    <text x="${n(leftX + 24.5)}" y="${n(leftSafeTop + 9.6)}" text-anchor="middle" font-family="${escapeXml(headingFont)}" font-size="3" font-weight="700" fill="${LH_COLORS.navy}">LUCKY HOUSE SAFARIS</text>`,
    `  </g>`,
    `  <g id="month-header">`,
    `    <text x="${n(leftX)}" y="${n(leftSafeTop + 25.2)}" font-family="${escapeXml(headingFont)}" font-size="6.3" font-weight="700" fill="${LH_COLORS.gold}">${escapeXml(monthData.monthName)}</text>`,
    `    <text x="${n(leftX + 46)}" y="${n(leftSafeTop + 25)}" font-family="${escapeXml(bodyFont)}" font-size="4.2" font-weight="500" fill="${LH_COLORS.navyMuted}">${escapeXml(`| ${monthData.year}`)}</text>`,
    `  </g>`,
    `  <g id="calendar-grid">`,
    ...gridLines,
    ...rowLabels,
    ...dateNodes,
    `  </g>`,
    legendLines.join('\n'),
    buildContactBarGroup(bodyFont, bleed, trimW, trimH),
    `</svg>`,
  ]
    .filter(Boolean)
    .join('\n');
}
