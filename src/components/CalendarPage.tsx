import React from 'react';
import {
  BottomContactBar,
  BrandLogoBadge,
  ServiceAddOnCards,
  WaveBackdropSvg,
} from '@/components/LuckyHouseChrome';
import { PrintGuides } from '@/components/PrintGuides';
import {
  LH_COLORS,
  LH_SEASONS,
  LH_TICKETING_IMAGES,
  LH_VISA_IMAGES,
  LUCKY_HOUSE_MONTHS,
} from '@/config/luckyHouse';
import { normalizeHex } from '@/lib/color';
import { getEffectivePageSize, resolveFontFamily } from '@/lib/defaults';
import { CalendarConfig, MonthCalendarData } from '@/types/calendar';

export interface CalendarPageProps {
  config: CalendarConfig;
  monthData: MonthCalendarData;
  isExport?: boolean;
  showGuides?: boolean;
}

export function CalendarPage({
  config,
  monthData,
  isExport = false,
  showGuides = false,
}: CalendarPageProps) {
  const geom = getEffectivePageSize(config.dimensions);
  const { pageW, pageH, trimW, trimH, bleed, bindingTop } = geom;

  const headingFont = resolveFontFamily(config.theme.headingFont);
  const bodyFont = resolveFontFamily(config.theme.bodyFont);
  const accentColor = normalizeHex(config.theme.accentColor, LH_COLORS.orange);

  const monthInfo = LUCKY_HOUSE_MONTHS[monthData.monthIndex] ?? LUCKY_HOUSE_MONTHS[0];
  const seasonInfo = LH_SEASONS[monthInfo.season];
  const heroSrc = config.monthImages?.[monthData.monthIndex] || monthInfo.image;
  const ticketingSrc = LH_TICKETING_IMAGES[monthData.monthIndex % LH_TICKETING_IMAGES.length];
  const visaSrc = LH_VISA_IMAGES[monthData.monthIndex % LH_VISA_IMAGES.length];

  const weekCount = monthData.weeks.length;
  const leftSafeTop = bleed + Math.max(19, bindingTop + 1);

  return (
    <div
      data-calendar-page={monthData.monthNumberPadded}
      style={{
        width: `${pageW}mm`,
        height: `${pageH}mm`,
        backgroundColor: LH_COLORS.cream,
        color: LH_COLORS.charcoal,
        position: 'relative',
        overflow: 'hidden',
        boxSizing: 'border-box',
        fontFamily: bodyFont,
        letterSpacing: 'normal',
      }}
    >
      {/* Layer 1: Right-Side Full-Bleed Destination Photography */}
      <div
        style={{
          position: 'absolute',
          left: `${bleed + 82}mm`,
          top: 0,
          width: `${trimW - 82 + bleed}mm`,
          height: `${bleed + 81}mm`,
          overflow: 'hidden',
          backgroundColor: LH_COLORS.navy,
        }}
      >
        <img
          src={heroSrc}
          alt={monthInfo.destination}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: monthInfo.imagePosition,
            display: 'block',
          }}
        />
      </div>

      {/* Crisp Sunset Orange Accent Bar Under Hero Photo */}
      <div
        style={{
          position: 'absolute',
          left: `${bleed + 82}mm`,
          top: `${bleed + 81}mm`,
          width: `${trimW - 82 + bleed}mm`,
          height: '0.7mm',
          backgroundColor: LH_COLORS.orange,
        }}
      />

      {/* Layer 2: Right-Side Lower Warm Cream Panel */}
      <div
        style={{
          position: 'absolute',
          left: `${bleed + 82}mm`,
          top: `${bleed + 81.7}mm`,
          width: `${trimW - 82 + bleed}mm`,
          height: '49mm',
          backgroundColor: LH_COLORS.cream,
        }}
      />

      {/* Right Lower Editorial Content: Destination, Quote, Air Ticketing & Visa Processing */}
      <div
        style={{
          position: 'absolute',
          left: `${bleed + 101}mm`,
          top: `${bleed + 83.2}mm`,
          width: '103mm',
          height: '44.3mm',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: '1.3mm',
          boxSizing: 'border-box',
          letterSpacing: 'normal',
        }}
      >
        {/* Destination + Season + Quote Block */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1.2mm',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '2mm',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1.5mm',
                minWidth: 0,
              }}
            >
              <span
                style={{
                  width: '2mm',
                  height: '2mm',
                  borderRadius: '999px',
                  backgroundColor: seasonInfo.color,
                  display: 'inline-block',
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  fontFamily: headingFont,
                  fontSize: '3.5mm',
                  fontWeight: 700,
                  color: LH_COLORS.espresso,
                  lineHeight: 1.1,
                  whiteSpace: 'nowrap',
                  letterSpacing: 'normal',
                }}
              >
                {monthInfo.destination}
              </span>
              <span
                style={{
                  fontFamily: bodyFont,
                  fontSize: '2mm',
                  fontWeight: 500,
                  color: LH_COLORS.bark,
                  lineHeight: 1.1,
                  whiteSpace: 'nowrap',
                  letterSpacing: 'normal',
                }}
              >
                {`· ${monthInfo.country}`}
              </span>
            </div>

            <span
              style={{
                backgroundColor: LH_COLORS.navy,
                color: LH_COLORS.white,
                fontFamily: bodyFont,
                fontSize: '1.45mm',
                fontWeight: 600,
                padding: '0.55mm 1.6mm',
                borderRadius: '1mm',
                lineHeight: 1.1,
                whiteSpace: 'nowrap',
                flexShrink: 0,
                letterSpacing: 'normal',
              }}
            >
              {monthInfo.category}
            </span>
          </div>

          <div
            style={{
              borderLeft: `0.65mm solid ${LH_COLORS.orange}`,
              paddingLeft: '2mm',
              fontFamily: headingFont,
              fontStyle: 'italic',
              fontSize: '2.02mm',
              fontWeight: 400,
              color: LH_COLORS.bark,
              lineHeight: 1.25,
              letterSpacing: 'normal',
            }}
          >
            {`“${monthInfo.quote}”`}
          </div>
        </div>

        {/* Mandatory Add-On Cards: Air ticketing + Visa processing */}
        <div
          style={{
            height: '24.8mm',
            width: '100%',
            flexShrink: 0,
          }}
        >
          <ServiceAddOnCards
            ticketingSrc={ticketingSrc}
            visaSrc={visaSrc}
            bodyFont={bodyFont}
          />
        </div>
      </div>

      {/* Layer 3: S-Curve Safari Navy Left Panel & Dual Accent Wave Ribbons */}
      <WaveBackdropSvg bleedMm={bleed} trimW={trimW} trimH={trimH} />

      {/* Layer 4: Left Safari Navy Content (strictly below 18mm spiral safe zone) */}
      <div
        style={{
          position: 'absolute',
          left: `${bleed + 6.5}mm`,
          top: `${leftSafeTop}mm`,
          width: '81.5mm',
          height: '108.5mm',
          display: 'flex',
          flexDirection: 'column',
          boxSizing: 'border-box',
          letterSpacing: 'normal',
        }}
      >
        {/* Company Logo on Warm Cream Card */}
        <div style={{ flexShrink: 0 }}>
          <BrandLogoBadge />
        </div>

        {/* Month | Year Header (inspired by inspo-1.jpeg) */}
        <div
          style={{
            marginTop: '1.7mm',
            display: 'flex',
            alignItems: 'baseline',
            gap: '2.2mm',
            flexShrink: 0,
            letterSpacing: 'normal',
          }}
        >
          <span
            style={{
              fontFamily: headingFont,
              fontSize: '6.3mm',
              fontWeight: 700,
              color: LH_COLORS.gold,
              lineHeight: 1.05,
              letterSpacing: 'normal',
            }}
          >
            {monthData.monthName}
          </span>
          <span
            style={{
              fontFamily: bodyFont,
              fontSize: '4.5mm',
              fontWeight: 300,
              color: LH_COLORS.navyLine,
              lineHeight: 1,
            }}
          >
            |
          </span>
          <span
            style={{
              fontFamily: bodyFont,
              fontSize: '4.2mm',
              fontWeight: 500,
              color: LH_COLORS.navyMuted,
              lineHeight: 1,
              letterSpacing: 'normal',
            }}
          >
            {monthData.year}
          </span>
        </div>

        {/* Transposed Calendar Grid (M T W T F S S rows, dotted horizontal lines) */}
        <div
          style={{
            marginTop: '1.5mm',
            display: 'flex',
            flexDirection: 'column',
            flexShrink: 0,
            letterSpacing: 'normal',
          }}
        >
          {monthData.weekdayHeaders.map((wd, rowIdx) => (
            <div
              key={`${wd.label}-${rowIdx}`}
              style={{
                display: 'grid',
                gridTemplateColumns: `6.5mm repeat(${weekCount}, minmax(0, 1fr))`,
                alignItems: 'center',
                height: '5.8mm',
                borderBottom:
                  rowIdx < 6 ? `0.3mm dotted ${LH_COLORS.navyLine}` : 'none',
                boxSizing: 'border-box',
              }}
            >
              {/* Weekday single-letter label */}
              <div
                style={{
                  fontFamily: bodyFont,
                  fontSize: '2.25mm',
                  fontWeight: 700,
                  color: wd.isWeekend ? LH_COLORS.weekend : LH_COLORS.white,
                  lineHeight: 1,
                  letterSpacing: 'normal',
                }}
              >
                {wd.label.slice(0, 1)}
              </div>

              {/* Week columns for this weekday */}
              {monthData.weeks.map((week, colIdx) => {
                const cell = week[rowIdx];
                if (!cell) {
                  return <div key={`empty-${rowIdx}-${colIdx}`} />;
                }
                const showNumber = cell.isCurrentMonth || config.showOverflowDates;
                if (!showNumber) {
                  return <div key={cell.date} />;
                }

                const primaryHoliday = cell.isCurrentMonth ? cell.holidays[0] : undefined;
                const holidayColor = primaryHoliday
                  ? normalizeHex(primaryHoliday.color, accentColor)
                  : null;

                const dayLabel = String(cell.day).padStart(2, '0');
                const numColor = !cell.isCurrentMonth
                  ? LH_COLORS.navyLine
                  : holidayColor
                  ? LH_COLORS.white
                  : cell.isWeekend
                  ? LH_COLORS.weekend
                  : LH_COLORS.white;

                return (
                  <div
                    key={cell.date}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      height: '100%',
                    }}
                  >
                    <span
                      style={{
                        width: '4.5mm',
                        height: '4.5mm',
                        borderRadius: '999px',
                        backgroundColor: holidayColor ?? 'transparent',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontFamily: bodyFont,
                        fontSize: '2.2mm',
                        fontWeight: holidayColor ? 700 : 500,
                        color: numColor,
                        lineHeight: 1,
                        letterSpacing: 'normal',
                      }}
                    >
                      {dayLabel}
                    </span>
                  </div>
                );
              })}
            </div>
          ))}
        </div>

        {/* Bottom Events List — strictly Date + Event Name */}
        {config.showHolidayLegend && monthData.monthHolidays.length > 0 && (
          <div
            style={{
              marginTop: '1.8mm',
              paddingTop: '1.2mm',
              borderTop: `0.25mm solid ${LH_COLORS.navyLine}`,
              display: 'grid',
              gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
              columnGap: '2mm',
              rowGap: '0.5mm',
              alignContent: 'start',
              letterSpacing: 'normal',
            }}
          >
            {monthData.monthHolidays.map((entry, idx) => {
              const dotColor = normalizeHex(entry.color, accentColor);
              return (
                <div
                  key={`${entry.date}-${idx}`}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '0.85mm',
                    minWidth: 0,
                  }}
                >
                  <span
                    style={{
                      width: '1.15mm',
                      height: '1.15mm',
                      borderRadius: '999px',
                      backgroundColor: dotColor,
                      display: 'inline-block',
                      flexShrink: 0,
                      marginTop: '0.4mm',
                    }}
                  />
                  <span
                    style={{
                      fontFamily: bodyFont,
                      fontSize: '1.42mm',
                      fontWeight: 400,
                      color: LH_COLORS.navyMuted,
                      lineHeight: 1.18,
                      letterSpacing: 'normal',
                    }}
                  >
                    <strong style={{ fontWeight: 700, color: LH_COLORS.white }}>
                      {`${monthData.monthShort} ${entry.day}`}
                    </strong>
                    {` ${entry.label}`}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Layer 5: Angled White Bottom Contact Bar */}
      <BottomContactBar bodyFont={bodyFont} bleedMm={bleed} trimW={trimW} />

      {/* Layer 6: Preview-Only Print Guides — strictly omitted on export */}
      {!isExport && showGuides && (
        <PrintGuides geom={geom} bleedEnabled={config.dimensions.bleedEnabled} />
      )}
    </div>
  );
}
