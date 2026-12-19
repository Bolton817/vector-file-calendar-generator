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
  LH_TICKETING_IMAGES,
  LH_VISA_IMAGES,
} from '@/config/luckyHouse';
import { getEffectivePageSize, resolveFontFamily } from '@/lib/defaults';
import { CalendarConfig } from '@/types/calendar';

export interface CoverPageProps {
  config: CalendarConfig;
  isExport?: boolean;
  showGuides?: boolean;
}

export function CoverPage({
  config,
  isExport = false,
  showGuides = false,
}: CoverPageProps) {
  const geom = getEffectivePageSize(config.dimensions);
  const { pageW, pageH, trimW, trimH, bleed, bindingTop } = geom;

  const yearFont = resolveFontFamily(config.cover?.yearFont || config.theme.headingFont);
  const bodyFont = resolveFontFamily(config.theme.bodyFont);

  const coverImage = config.cover?.imageSrc || '/monthly-images/feb-amboseli.jpg';
  const leftSafeTop = bleed + Math.max(19, bindingTop + 1);

  return (
    <div
      data-calendar-page="cover"
      style={{
        width: `${pageW}mm`,
        height: `${pageH}mm`,
        backgroundColor: LH_COLORS.navy,
        color: LH_COLORS.white,
        position: 'relative',
        overflow: 'hidden',
        boxSizing: 'border-box',
        fontFamily: bodyFont,
        letterSpacing: 'normal',
      }}
    >
      {/* Right Full-Bleed Cover Safari Photograph */}
      <div
        style={{
          position: 'absolute',
          left: `${bleed + 80}mm`,
          top: 0,
          width: `${trimW - 80 + bleed}mm`,
          height: `${bleed + 131}mm`,
          overflow: 'hidden',
          backgroundColor: LH_COLORS.navy,
        }}
      >
        <img
          src={coverImage}
          alt="Lucky House Safaris 2027"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: '55% 45%',
            display: 'block',
          }}
        />
      </div>

      {/* S-Curve Safari Navy Wave Backdrop */}
      <WaveBackdropSvg bleedMm={bleed} trimW={trimW} trimH={trimH} />

      {/* Left Safari Navy Cover Composition (strictly below 18mm spiral zone) */}
      <div
        style={{
          position: 'absolute',
          left: `${bleed + 6.5}mm`,
          top: `${leftSafeTop}mm`,
          width: '82mm',
          height: '108mm',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          boxSizing: 'border-box',
          letterSpacing: 'normal',
        }}
      >
        {/* Company Logo */}
        <div>
          <BrandLogoBadge compact />
        </div>

        {/* Sculptural 2027 Year Centerpiece */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            gap: '3mm',
            letterSpacing: 'normal',
          }}
        >
          <div
            style={{
              width: '18mm',
              height: '0.7mm',
              backgroundColor: LH_COLORS.orange,
            }}
          />
          <div
            style={{
              fontFamily: yearFont,
              fontSize: '25mm',
              fontWeight: 700,
              color: LH_COLORS.gold,
              lineHeight: 0.9,
              letterSpacing: 'normal',
            }}
          >
            {config.year}
          </div>
          {config.cover?.subtitle?.trim() && (
            <div
              style={{
                fontFamily: yearFont,
                fontStyle: 'italic',
                fontSize: '2.6mm',
                fontWeight: 400,
                color: LH_COLORS.cream,
                lineHeight: 1.3,
                maxWidth: '76mm',
                letterSpacing: 'normal',
              }}
            >
              {config.cover.subtitle}
            </div>
          )}
          <div
            style={{
              width: '18mm',
              height: '0.7mm',
              backgroundColor: LH_COLORS.orange,
            }}
          />
        </div>

        {/* Mandatory Air ticketing + Visa processing cards */}
        <div
          style={{
            height: '24.5mm',
            width: '100%',
            flexShrink: 0,
          }}
        >
          <ServiceAddOnCards
            ticketingSrc={LH_TICKETING_IMAGES[0]}
            visaSrc={LH_VISA_IMAGES[0]}
            bodyFont={bodyFont}
            compact
          />
        </div>
      </div>

      {/* Bottom Angled White Contact Bar */}
      <BottomContactBar bodyFont={bodyFont} bleedMm={bleed} trimW={trimW} />

      {/* Preview-Only Print Guides — strictly omitted on export */}
      {!isExport && showGuides && (
        <PrintGuides geom={geom} bleedEnabled={config.dimensions.bleedEnabled} />
      )}
    </div>
  );
}
