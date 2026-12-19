import React from 'react';
import { EffectivePageGeometry } from '@/lib/defaults';

interface PrintGuidesProps {
  geom: EffectivePageGeometry;
  bleedEnabled: boolean;
}

/**
 * Preview-only trim & 18mm spiral/wire-O binding safe zone overlay.
 * Must NEVER be mounted when isExport === true.
 */
export function PrintGuides({ geom, bleedEnabled }: PrintGuidesProps) {
  const { trimW, trimH, bleed, bindingTop } = geom;
  const holeCount = Math.max(8, Math.floor(trimW / 14));
  const holePositions = Array.from({ length: holeCount }, (_, i) =>
    Number((((i + 0.5) / holeCount) * trimW).toFixed(2))
  );

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
      }}
    >
      {bleedEnabled && bleed > 0 && (
        <div
          style={{
            position: 'absolute',
            left: `${bleed}mm`,
            top: `${bleed}mm`,
            width: `${trimW}mm`,
            height: `${trimH}mm`,
            border: '0.35mm dashed #0284C7',
            boxSizing: 'border-box',
          }}
        >
          <span
            style={{
              position: 'absolute',
              right: '1.5mm',
              bottom: '1mm',
              fontSize: '1.8mm',
              fontWeight: 600,
              color: '#0284C7',
              backgroundColor: 'rgba(255,255,255,0.85)',
              padding: '0.3mm 1mm',
              borderRadius: '0.5mm',
            }}
          >
            {`TRIM ${trimW}×${trimH}mm (${bleed}mm BLEED)`}
          </span>
        </div>
      )}

      {bindingTop > 0 && (
        <div
          style={{
            position: 'absolute',
            left: `${bleed}mm`,
            top: `${bleed}mm`,
            width: `${trimW}mm`,
            height: `${bindingTop}mm`,
            backgroundColor: 'rgba(239, 68, 68, 0.08)',
            borderBottom: '0.35mm dashed #EF4444',
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingTop: '2.5mm',
            paddingBottom: '1.5mm',
          }}
        >
          <div
            style={{
              position: 'relative',
              width: '100%',
              height: '3.2mm',
            }}
          >
            {holePositions.map((posMm, i) => (
              <span
                key={`punch-${i}`}
                style={{
                  position: 'absolute',
                  left: `${posMm}mm`,
                  top: '0mm',
                  transform: 'translateX(-50%)',
                  width: '3mm',
                  height: '3mm',
                  borderRadius: '999px',
                  border: '0.3mm solid rgba(239, 68, 68, 0.45)',
                  backgroundColor: 'rgba(255, 255, 255, 0.65)',
                  display: 'block',
                }}
              />
            ))}
          </div>
          <span
            style={{
              fontSize: '1.95mm',
              fontWeight: 600,
              color: '#DC2626',
              backgroundColor: 'rgba(255, 255, 255, 0.85)',
              padding: '0.4mm 1.5mm',
              borderRadius: '0.6mm',
            }}
          >
            {`SPIRAL / WIRE-O BINDING SAFE ZONE (${bindingTop}mm) — HIDDEN ON EXPORT`}
          </span>
        </div>
      )}
    </div>
  );
}
