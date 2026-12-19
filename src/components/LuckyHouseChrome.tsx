import React from 'react';
import { LH_COLORS, LH_CONTACT } from '@/config/luckyHouse';

interface WaveBackdropProps {
  bleedMm?: number;
  trimW?: number;
  trimH?: number;
}

/**
 * Print-safe SVG wave separating the left Safari Navy panel from the right
 * hero photography and warm cream panel (inspired by inspo-1.jpeg).
 */
export function WaveBackdropSvg({
  bleedMm = 0,
  trimW = 210,
  trimH = 148,
}: WaveBackdropProps) {
  const pageW = trimW + bleedMm * 2;
  const pageH = trimH + bleedMm * 2;

  return (
    <svg
      width={`${pageW}mm`}
      height={`${pageH}mm`}
      viewBox={`${-bleedMm} ${-bleedMm} ${pageW} ${pageH}`}
      preserveAspectRatio="none"
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
      }}
    >
      {/* White outer ribbon edge along S-curve */}
      <path
        d={`M ${-bleedMm} ${-bleedMm} L 97 ${-bleedMm} C 87 24, 108 54, 97 82 C 89 101, 97 118, 93 135 L ${-bleedMm} 135 Z`}
        fill={LH_COLORS.white}
      />
      {/* Sunset Orange accent wave ribbon */}
      <path
        d={`M ${-bleedMm} ${-bleedMm} L 95.3 ${-bleedMm} C 85.3 24, 106.3 54, 95.3 82 C 87.3 101, 95.3 118, 91.3 135 L ${-bleedMm} 135 Z`}
        fill={LH_COLORS.orange}
      />
      {/* Warm Gold inner highlight ribbon */}
      <path
        d={`M ${-bleedMm} ${-bleedMm} L 93.2 ${-bleedMm} C 83.2 24, 104.2 54, 93.2 82 C 85.2 101, 93.2 118, 89.2 135 L ${-bleedMm} 135 Z`}
        fill={LH_COLORS.gold}
      />
      {/* Primary Safari Navy left panel */}
      <path
        d={`M ${-bleedMm} ${-bleedMm} L 92.3 ${-bleedMm} C 82.3 24, 103.3 54, 92.3 82 C 84.3 101, 92.3 118, 88.3 135 L ${-bleedMm} 135 Z`}
        fill={LH_COLORS.navy}
      />
    </svg>
  );
}

/**
 * Light Warm Cream badge ensuring the dark-navy safari-logo.png stays sharp
 * and legible over the Safari Navy left panel.
 */
export function BrandLogoBadge({ compact = false }: { compact?: boolean }) {
  return (
    <div
      style={{
        width: compact ? '54mm' : '49mm',
        height: compact ? '19mm' : '17.2mm',
        backgroundColor: LH_COLORS.cream,
        border: `0.35mm solid ${LH_COLORS.gold}`,
        borderRadius: '2mm',
        padding: compact ? '1.3mm 2.8mm' : '1.1mm 2.5mm',
        boxSizing: 'border-box',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <img
        src={LH_CONTACT.logoSrc}
        alt="Lucky House Safaris"
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'contain',
          display: 'block',
        }}
      />
    </div>
  );
}

interface ServiceAddOnCardsProps {
  ticketingSrc: string;
  visaSrc: string;
  bodyFont: string;
  compact?: boolean;
}

/**
 * Mandatory two-card add-on row showing one Air ticketing PNG and one
 * Visa processing PNG with crisp labels directly underneath each image.
 */
export function ServiceAddOnCards({
  ticketingSrc,
  visaSrc,
  bodyFont,
  compact = false,
}: ServiceAddOnCardsProps) {
  const cards = [
    { src: ticketingSrc, label: 'Air ticketing' },
    { src: visaSrc, label: 'Visa processing' },
  ];

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
        gap: compact ? '2.4mm' : '3mm',
        width: '100%',
        height: '100%',
        boxSizing: 'border-box',
        letterSpacing: 'normal',
      }}
    >
      {cards.map((card) => (
        <div
          key={card.label}
          style={{
            backgroundColor: LH_COLORS.white,
            border: `0.3mm solid ${LH_COLORS.stone}`,
            borderRadius: '1.8mm',
            padding: compact ? '1.1mm 1.5mm 1.2mm' : '1.2mm 1.8mm 1.4mm',
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            minHeight: 0,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              flex: 1,
              width: '100%',
              minHeight: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '0.3mm',
              boxSizing: 'border-box',
            }}
          >
            <img
              src={card.src}
              alt={card.label}
              style={{
                maxWidth: '100%',
                maxHeight: '100%',
                objectFit: 'contain',
                display: 'block',
              }}
            />
          </div>
          <div
            style={{
              fontFamily: bodyFont,
              fontSize: compact ? '1.95mm' : '2.1mm',
              fontWeight: 700,
              color: LH_COLORS.navy,
              lineHeight: 1.15,
              textAlign: 'center',
              marginTop: '0.7mm',
              flexShrink: 0,
              letterSpacing: 'normal',
            }}
          >
            {card.label}
          </div>
        </div>
      ))}
    </div>
  );
}

interface BottomContactBarProps {
  bodyFont: string;
  bleedMm?: number;
  trimW?: number;
}

/**
 * Inspo-1 angled white footer bar with circular vector icons, diagonal slash
 * separator, Nairobi office details, and "Call to Know More" block.
 */
export function BottomContactBar({
  bodyFont,
  bleedMm = 0,
  trimW = 210,
}: BottomContactBarProps) {
  const barW = trimW + bleedMm * 2;
  const barH = 19 + bleedMm;

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        bottom: 0,
        width: `${barW}mm`,
        height: `${barH}mm`,
        boxSizing: 'border-box',
        letterSpacing: 'normal',
      }}
    >
      {/* Angled white footer shape + diagonal navy/orange divider */}
      <svg
        width={`${barW}mm`}
        height={`${barH}mm`}
        viewBox={`0 0 ${barW} ${barH}`}
        preserveAspectRatio="none"
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
        }}
      >
        <polygon
          points={`0,2.2 ${barW},0 ${barW},${barH} 0,${barH}`}
          fill={LH_COLORS.white}
        />
        <line
          x1="0"
          y1="2.2"
          x2={barW}
          y2="0"
          stroke={LH_COLORS.stone}
          strokeWidth="0.35"
        />
        {/* Diagonal slash matching inspo-1.jpeg */}
        <polygon
          points={`123,${barH} 131,1.0 132.1,1.0 124.1,${barH}`}
          fill={LH_COLORS.navy}
        />
        <polygon
          points={`120.8,${barH} 128.8,1.05 129.5,1.05 121.5,${barH}`}
          fill={LH_COLORS.orange}
        />
      </svg>

      {/* Footer Content inside trim safe area */}
      <div
        style={{
          position: 'absolute',
          left: `${bleedMm + 7}mm`,
          right: `${bleedMm + 6}mm`,
          top: '2.8mm',
          bottom: `${bleedMm + 1.5}mm`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontFamily: bodyFont,
          letterSpacing: 'normal',
        }}
      >
        {/* Left: Website, Email & Nairobi Office */}
        <div
          style={{
            width: '115mm',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.6mm',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '4mm',
            }}
          >
            {/* Website */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5mm' }}>
              <svg width="3.8mm" height="3.8mm" viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="11" fill={LH_COLORS.navy} />
                <circle
                  cx="12"
                  cy="12"
                  r="6.2"
                  fill="none"
                  stroke={LH_COLORS.white}
                  strokeWidth="1.4"
                />
                <ellipse
                  cx="12"
                  cy="12"
                  rx="2.8"
                  ry="6.2"
                  fill="none"
                  stroke={LH_COLORS.white}
                  strokeWidth="1.2"
                />
                <line
                  x1="5.8"
                  y1="12"
                  x2="18.2"
                  y2="12"
                  stroke={LH_COLORS.white}
                  strokeWidth="1.2"
                />
              </svg>
              <span
                style={{
                  fontSize: '2.15mm',
                  fontWeight: 600,
                  color: LH_COLORS.charcoal,
                  letterSpacing: 'normal',
                }}
              >
                {LH_CONTACT.website}
              </span>
            </div>

            {/* Email */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5mm' }}>
              <svg width="3.8mm" height="3.8mm" viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="11" fill={LH_COLORS.navy} />
                <rect
                  x="6"
                  y="8"
                  width="12"
                  height="8"
                  rx="1"
                  fill="none"
                  stroke={LH_COLORS.white}
                  strokeWidth="1.4"
                />
                <polyline
                  points="6.5,8.5 12,13 17.5,8.5"
                  fill="none"
                  stroke={LH_COLORS.white}
                  strokeWidth="1.4"
                />
              </svg>
              <span
                style={{
                  fontSize: '2.15mm',
                  fontWeight: 600,
                  color: LH_COLORS.charcoal,
                  letterSpacing: 'normal',
                }}
              >
                {LH_CONTACT.email}
              </span>
            </div>
          </div>

          {/* Office Address */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5mm' }}>
            <svg width="3.8mm" height="3.8mm" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="11" fill={LH_COLORS.orange} />
              <path
                d="M12 6.5C9.8 6.5 8 8.2 8 10.4C8 13.4 12 17.8 12 17.8C12 17.8 16 13.4 16 10.4C16 8.2 14.2 6.5 12 6.5Z"
                fill="none"
                stroke={LH_COLORS.white}
                strokeWidth="1.5"
              />
              <circle cx="12" cy="10.4" r="1.4" fill={LH_COLORS.white} />
            </svg>
            <span
              style={{
                fontSize: '2.05mm',
                fontWeight: 500,
                color: LH_COLORS.bark,
                letterSpacing: 'normal',
              }}
            >
              {LH_CONTACT.address}
            </span>
          </div>
        </div>

        {/* Right: Call to Know More */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '2.4mm',
            paddingLeft: '4mm',
          }}
        >
          <svg width="7.2mm" height="7.2mm" viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M12 2.5C6.8 2.5 2.5 6.4 2.5 11.2C2.5 13.5 3.5 15.6 5.2 17.2L4.2 21L8.1 19.6C9.3 20 10.6 20.2 12 20.2C17.2 20.2 21.5 16.3 21.5 11.4C21.5 6.4 17.2 2.5 12 2.5Z"
              fill={LH_COLORS.navy}
            />
            <path
              d="M9.4 7.8C9.1 7.8 8.6 8.1 8.4 8.6C8.1 9.3 8.4 10.9 9.9 12.6C11.4 14.2 13 14.8 13.9 14.7C14.5 14.6 15 14.1 15.2 13.6L13.8 12.6C13.5 12.4 13.1 12.5 12.9 12.8L12.5 13.2C11.9 12.9 10.7 11.8 10.4 11.1L10.9 10.7C11.2 10.4 11.3 10 11.1 9.7L10.1 8.1C9.9 7.9 9.6 7.8 9.4 7.8Z"
              fill={LH_COLORS.gold}
            />
          </svg>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3mm' }}>
            <span
              style={{
                fontSize: '1.9mm',
                fontWeight: 600,
                color: LH_COLORS.bark,
                lineHeight: 1.1,
                letterSpacing: 'normal',
              }}
            >
              Call to Know More
            </span>
            <span
              style={{
                fontSize: '3.05mm',
                fontWeight: 700,
                color: LH_COLORS.navy,
                lineHeight: 1.1,
                letterSpacing: 'normal',
              }}
            >
              {LH_CONTACT.phonePrimary}
            </span>
            <span
              style={{
                fontSize: '1.75mm',
                fontWeight: 500,
                color: LH_COLORS.orange,
                lineHeight: 1.1,
                letterSpacing: 'normal',
              }}
            >
              {`${LH_CONTACT.phoneSecondary} · ${LH_CONTACT.social}`}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
